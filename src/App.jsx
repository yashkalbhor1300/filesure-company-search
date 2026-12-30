
import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Building2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  MapPin,
  CalendarDays,
  IndianRupee,
  Database,
  SlidersHorizontal,
  X,
  ArrowUpRight,
} from 'lucide-react';

import { useCompanies } from './hooks/useCompanies';
import { createCompanySearch, searchCompanies } from './utils/search';

function getStatusStyle(status) {
  const styles = {
    Active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    Amalgamated: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    'Strike Off': 'bg-rose-50 text-rose-700 ring-rose-600/20',
    'Under Liquidation': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  };

  return styles[status] || 'bg-slate-100 text-slate-700 ring-slate-500/20';
}

function formatCapital(value) {
  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return 'Not available';
  }

  return `₹${amount.toLocaleString('en-IN')}`;
}

function App() {
  const { companies, loading, error } = useCompanies();

  const [query, setQuery] = useState('');
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedStatus, setSelectedStatus] = useState('All Statuses');
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;

  // Build the search index.
  const fuse = useMemo(
    () => createCompanySearch(companies),
    [companies]
  );

  // Generate filter options from company data.
  const states = useMemo(
    () => [
      'All States',
      ...[...new Set(companies.map((company) => company.state).filter(Boolean))].sort(),
    ],
    [companies]
  );

  const statuses = useMemo(
    () => [
      'All Statuses',
      ...[...new Set(companies.map((company) => company.status).filter(Boolean))].sort(),
    ],
    [companies]
  );

  // Search and filter records.
  const results = useMemo(
    () =>
      searchCompanies(
        fuse,
        companies,
        query,
        selectedState,
        selectedStatus
      ),
    [fuse, companies, query, selectedState, selectedStatus]
  );

  // Dashboard statistics.
  const activeCompanies = useMemo(
    () => companies.filter((company) => company.status === 'Active').length,
    [companies]
  );

  const totalStates = states.length - 1;

  // Pagination.
  const totalPages = Math.ceil(results.length / pageSize);

  const paginatedResults = results.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [query, selectedState, selectedStatus]);

  // Clear all search filters.
  const clearFilters = () => {
    setQuery('');
    setSelectedState('All States');
    setSelectedStatus('All Statuses');
    setCurrentPage(1);
  };

  const hasFilters =
    query.trim() !== '' ||
    selectedState !== 'All States' ||
    selectedStatus !== 'All Statuses';

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900">

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg shadow-blue-700/20">
              <Building2 size={23} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-950">
                FileSure
              </h1>
              <p className="text-xs font-medium tracking-wide text-slate-500">
                COMPANY SEARCH
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2">
            <ShieldCheck size={16} className="text-emerald-600" />
            <span className="hidden text-xs font-semibold text-emerald-700 sm:inline">
              Company Information
            </span>
            <span className="text-xs font-semibold text-emerald-700 sm:hidden">
              Verified data
            </span>
          </div>

        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        {/* Hero Section */}
        <section className="mb-9">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Company Intelligence Platform
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Find the right
                <span className="text-blue-700"> company.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                Search Indian companies using their current name, previous
                name, or Corporate Identification Number. Find the information
                you need in seconds.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Database size={18} className="text-blue-600" />
              <span>Company records database</span>
            </div>

          </div>

        </section>

        {/* Dashboard Statistics */}
        {!loading && !error && (
          <section className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">

            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <Building2 size={22} />
              </div>

              <div>
                <p className="text-2xl font-extrabold text-slate-950">
                  {companies.length.toLocaleString('en-IN')}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  Total companies
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <ShieldCheck size={22} />
              </div>

              <div>
                <p className="text-2xl font-extrabold text-slate-950">
                  {activeCompanies.toLocaleString('en-IN')}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  Active companies
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
                <MapPin size={22} />
              </div>

              <div>
                <p className="text-2xl font-extrabold text-slate-950">
                  {totalStates}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  States and regions
                </p>
              </div>
            </div>

          </section>
        )}

        {/* Search Panel */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={18} className="text-blue-700" />
              <h3 className="font-bold text-slate-900">
                Search and filters
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Find and narrow down company records.
            </p>
          </div>

          <div className="p-5 sm:p-6">

            {/* Search Input */}
            <label
              htmlFor="company-search"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              Search companies
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3.5 transition focus-within:border-blue-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">

              <Search size={21} className="shrink-0 text-slate-400" />

              <input
                id="company-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Company name, previous name, or CIN..."
                maxLength={150}
                className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                >
                  <X size={18} />
                </button>
              )}

            </div>

            <p className="mt-2 text-xs text-slate-400">
              Tip: You can also search using a partially typed company name or CIN.
            </p>

            {/* Filters */}
            <div className="mt-6 grid gap-5 sm:grid-cols-2">

              <div>
                <label
                  htmlFor="state-filter"
                  className="mb-2 block text-sm font-semibold text-slate-800"
                >
                  State
                </label>

                <select
                  id="state-filter"
                  value={selectedState}
                  onChange={(event) => setSelectedState(event.target.value)}
                  className="w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                >
                  {states.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="status-filter"
                  className="mb-2 block text-sm font-semibold text-slate-800"
                >
                  Company status
                </label>

                <select
                  id="status-filter"
                  value={selectedStatus}
                  onChange={(event) => setSelectedStatus(event.target.value)}
                  className="w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {hasFilters && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

                <p className="text-xs text-slate-500">
                  Search filters are currently applied.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-semibold text-blue-700 transition hover:text-blue-900 hover:underline"
                >
                  Clear all filters
                </button>

              </div>
            )}

          </div>
        </section>

        {/* Results */}
        <section className="mt-9">

          {loading ? (

            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-20 text-center">
              <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" />
              <p className="font-semibold text-slate-700">
                Loading company records
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Please wait while we prepare the database.
              </p>
            </div>

          ) : error ? (

            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
              <h3 className="font-bold text-rose-800">
                Unable to load company data
              </h3>
              <p className="mt-2 text-sm text-rose-700">
                {error}
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800"
              >
                Reload page
              </button>
            </div>

          ) : (

            <>

              {/* Results Header */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div>
                  <h3 className="text-xl font-extrabold tracking-tight text-slate-950">
                    Search results
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Companies matching your search criteria
                  </p>
                </div>

                <div className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
                  <span className="text-sm font-bold text-blue-800">
                    {results.length.toLocaleString('en-IN')}
                  </span>
                  <span className="ml-1 text-xs font-medium text-blue-700">
                    {results.length === 1 ? 'company found' : 'companies found'}
                  </span>
                </div>

              </div>

              {/* No Results */}
              {results.length === 0 ? (

                <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm">

                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <Search size={29} />
                  </div>

                  <h4 className="text-lg font-bold text-slate-900">
                    No companies found
                  </h4>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                    We couldn't find a company matching your search.
                    Try checking the spelling, using a shorter company name,
                    searching by CIN or previous name, or changing your filters.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-6 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
                  >
                    Clear search and filters
                  </button>

                </div>

              ) : (

                <>

                  {/* Company Cards */}
                  <div className="grid gap-4">

                    {paginatedResults.map((company) => (

                      <article
                        key={company.company_number}
                        className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-6"
                      >

                        {/* Company Name and Status */}
                        <div className="flex flex-col justify-between gap-4 sm:flex-row">

                          <div className="min-w-0">

                            <div className="flex flex-wrap items-center gap-2">

                              <h4 className="text-base font-bold leading-snug text-slate-950 sm:text-lg">
                                {company.name}
                              </h4>

                              <ArrowUpRight
                                size={16}
                                className="text-slate-300 transition group-hover:text-blue-600"
                              />

                            </div>

                            {company.old_name && (
                              <p className="mt-1.5 text-sm text-slate-500">
                                Previously:
                                <span className="ml-1 font-medium text-slate-700">
                                  {company.old_name}
                                </span>
                              </p>
                            )}

                            <p className="mt-2 text-xs font-medium text-slate-500">
                              CIN:
                              <span className="ml-1 font-mono font-semibold text-slate-700">
                                {company.company_number}
                              </span>
                            </p>

                          </div>

                          <div className="sm:shrink-0">
                            <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${getStatusStyle(company.status)}`}>
                              {company.status}
                            </span>
                          </div>

                        </div>

                        {/* Company Information */}
                        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">

                          <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
                              <MapPin size={17} />
                            </div>

                            <div className="min-w-0">
                              <p className="text-xs font-medium text-slate-400">
                                Registered state
                              </p>
                              <p className="mt-1 text-sm font-semibold text-slate-800">
                                {company.state || 'Not available'}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-violet-50 p-2 text-violet-700">
                              <CalendarDays size={17} />
                            </div>

                            <div className="min-w-0">
                              <p className="text-xs font-medium text-slate-400">
                                Date of incorporation
                              </p>
                              <p className="mt-1 text-sm font-semibold text-slate-800">
                                {company.incorporated || 'Not available'}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-700">
                              <IndianRupee size={17} />
                            </div>

                            <div className="min-w-0">
                              <p className="text-xs font-medium text-slate-400">
                                Paid-up capital
                              </p>
                              <p className="mt-1 text-sm font-semibold text-slate-800">
                                {formatCapital(company.paid_up_capital_inr)}
                              </p>
                            </div>
                          </div>

                        </div>

                      </article>

                    ))}

                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">

                      <button
                        type="button"
                        onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                        disabled={currentPage === 1}
                        className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ChevronLeft size={17} />
                        Previous
                      </button>

                      <span className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-slate-600">
                        Page {currentPage} of {totalPages}
                      </span>

                      <button
                        type="button"
                        onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                        disabled={currentPage === totalPages}
                        className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Next
                        <ChevronRight size={17} />
                      </button>

                    </div>

                  )}

                  {/* Results Footer */}
                  <div className="mt-5 text-center">
                    <p className="text-xs text-slate-500">
                      Showing{' '}
                      {(currentPage - 1) * pageSize + 1}
                      {' '}to{' '}
                      {Math.min(currentPage * pageSize, results.length)}
                      {' '}of{' '}
                      {results.length.toLocaleString('en-IN')}
                      {' '}companies
                    </p>
                  </div>

                </>

              )}

            </>

          )}

        </section>

        {/* Data Disclaimer */}
        <div className="mt-8 flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-4">
          <ShieldCheck size={17} className="mt-0.5 shrink-0 text-slate-400" />
          <p className="text-xs leading-5 text-slate-500">
            Company information is provided from the dataset supplied for this
            project. Records are intended for search and demonstration purposes.
          </p>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center sm:flex-row sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-slate-700">
            FileSure <span className="font-normal text-slate-400">Company Search</span>
          </p>

          <p className="text-xs text-slate-400">
            Company data provided for this project.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;
