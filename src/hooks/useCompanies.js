import { useEffect, useState } from 'react';
import Papa from 'papaparse';
import { parseCompanies } from '../utils/csvParser';
import companiesUrl from '../data/companies.csv?url';

export function useCompanies() {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function loadCompanies() {
            try {
                const response = await fetch(companiesUrl);

                if (!response.ok) {
                    throw new Error('Unable to load company data.');
                }

                const csvText = await response.text();
                const records = parseCompanies(csvText);

                if (records.length === 0) {
                    throw new Error('No company records were found in the CSV.');
                }

                setCompanies(records);
            } catch (err) {
                setError(err.message || 'Something went wrong.');
            } finally {
                setLoading(false);
            }
        }

        loadCompanies();
    }, []);

    return { companies, loading, error };
}