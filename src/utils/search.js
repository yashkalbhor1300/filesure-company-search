
import Fuse from 'fuse.js';

function normalize(value = '') {
    return String(value)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

// Calculate the number of character edits between two words.
function levenshteinDistance(a, b) {
    const matrix = Array.from(
        { length: a.length + 1 },
        () => Array(b.length + 1).fill(0)
    );

    for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;

            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }

    return matrix[a.length][b.length];
}

export function createCompanySearch(companies) {
    return new Fuse(companies, {
        keys: ['name', 'old_name', 'company_number'],
        threshold: 0.4,
        ignoreLocation: true,
    });
}

// Every query word must match a word in the company name.
function matchesWithTypo(query, companyName) {
    const queryWords = normalize(query).split(' ').filter(Boolean);
    const companyWords = normalize(companyName).split(' ').filter(Boolean);

    if (!queryWords.length || !companyWords.length) {
        return false;
    }

    return queryWords.every((queryWord) => {
        return companyWords.some((companyWord) => {
            if (queryWord === companyWord) return true;

            // Allow one character mistake in words of 5+ characters.
            if (queryWord.length >= 5 && companyWord.length >= 5) {
                return levenshteinDistance(queryWord, companyWord) <= 1;
            }

            return false;
        });
    });
}

export function searchCompanies(fuse, companies, query, state, status) {
    const cleanQuery = normalize(query);
    let results = [];

    if (!cleanQuery) {
        results = [...companies];
    } else {
        // 1. Exact matches in company name, previous name or CIN.
        const exactMatches = companies.filter((company) =>
            normalize(company.name) === cleanQuery ||
            normalize(company.old_name) === cleanQuery ||
            normalize(company.company_number) === cleanQuery
        );

        // 2. Partial matches.
        const partialMatches = companies.filter((company) =>
            normalize(company.name).includes(cleanQuery) ||
            normalize(company.old_name).includes(cleanQuery) ||
            normalize(company.company_number).includes(cleanQuery)
        );

        // 3. Strict typo matching, only when exact and partial matches fail.
        const fuzzyMatches =
            exactMatches.length === 0 && partialMatches.length === 0
                ? companies.filter((company) =>
                    matchesWithTypo(query, company.name) ||
                    matchesWithTypo(query, company.old_name)
                )
                : [];

        if (exactMatches.length > 0) {
            results = exactMatches;
        } else if (partialMatches.length > 0) {
            results = partialMatches;
        } else {
            results = fuzzyMatches;
        }
    }

    // Apply state filter.
    if (state !== 'All States') {
        results = results.filter((company) => company.state === state);
    }

    // Apply status filter.
    if (status !== 'All Statuses') {
        results = results.filter((company) => company.status === status);
    }

    return results;
}
