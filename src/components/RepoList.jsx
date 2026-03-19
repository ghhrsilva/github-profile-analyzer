import React from 'react';

const RepoList = ({ repos }) => {
  if (!repos || repos.length === 0) return null;

  return (
    <div className="w-full mt-8">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        Latest Repositories
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.slice(0, 10).map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 hover:bg-slate-700/40 hover:border-slate-600 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group"
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-semibold text-blue-400 group-hover:text-blue-300 transition-colors truncate pr-4">
                {repo.name}
              </h4>
              <span className="flex items-center gap-1 text-slate-300 bg-slate-800/80 px-2 py-1 rounded-md text-sm font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {repo.stargazers_count}
              </span>
            </div>
            
            <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-grow">
              {repo.description || 'No description available'}
            </p>
            
            <div className="flex items-center mt-auto pt-4 border-t border-slate-700/30">
              {repo.language ? (
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                  {repo.language}
                </span>
              ) : (
                <span className="text-xs font-medium text-slate-500">No language</span>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default RepoList;
