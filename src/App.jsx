import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import RepoList from './components/RepoList';
import { fetchUser, fetchRepos } from './api/github';

function App() {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (searchUsername) => {
    try {
      setLoading(true);
      setError(null);
      setUsername(searchUsername);
      
      const userData = await fetchUser(searchUsername);
      setUser(userData);
      
      try {
        const reposData = await fetchRepos(searchUsername);
        setRepos(reposData);
      } catch (repoErr) {
        console.error("Failed to fetch repos", repoErr);
        // Continue even if repos fail
        setRepos([]);
      }
      
    } catch (err) {
      setError(err.message || 'Something went wrong');
      setUser(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 py-12 px-4 sm:px-6 lg:px-8 font-sans w-full flex flex-col items-center">
      <div className="w-full max-w-4xl flex flex-col items-center">
        <div className="text-center mb-10 w-full animate-fade-in-down">
          <svg className="mx-auto h-16 w-16 text-white mb-6 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
          </svg>
          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl mb-4 drop-shadow-md">
            GitHub Profile Analyzer
          </h1>
          <p className="max-w-xl mx-auto text-lg md:text-xl text-slate-400">
            Discover developers, explore their repositories, and analyze their GitHub presence.
          </p>
        </div>

        <div className="w-full max-w-2xl bg-slate-800/30 p-2 rounded-2xl backdrop-blur-md border border-slate-700/50 shadow-2xl mb-8 relative z-10">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>

        {error && (
          <div className="w-full max-w-2xl bg-red-900/40 border border-red-500/50 rounded-xl p-4 mb-8 text-center animate-pulse">
            <p className="text-red-200 text-lg font-medium flex items-center justify-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {error}
            </p>
          </div>
        )}

        {user && !error && (
          <div className="w-full flex flex-col items-center w-full max-w-4xl space-y-8 animate-fade-in-up transition-all duration-500 ease-out">
            <ProfileCard user={user} />
            <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-4"></div>
            <RepoList repos={repos} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
