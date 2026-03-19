import React from 'react';

const ProfileCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="bg-slate-800/50 rounded-2xl p-6 lg:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 w-full shadow-lg border border-slate-700/50 backdrop-blur-sm transition-all hover:border-slate-600/50 mt-8">
      <img
        src={user.avatar_url}
        alt={`${user.login}'s avatar`}
        className="w-32 h-32 rounded-full border-4 border-slate-700 shadow-md object-cover"
      />
      <div className="flex-1 text-center sm:text-left flex flex-col justify-center h-full">
        <h2 className="text-3xl font-bold text-white mb-1">
          {user.name || user.login}
        </h2>
        <a 
          href={user.html_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 transition-colors mb-4 inline-block font-medium"
        >
          @{user.login}
        </a>
        
        {user.bio && (
          <p className="text-slate-300 mb-6 leading-relaxed max-w-2xl">
            {user.bio}
          </p>
        )}
        
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-8 pt-4 border-t border-slate-700/50">
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-2xl font-bold text-white">{user.followers}</span>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold mt-1">Followers</span>
          </div>
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-2xl font-bold text-white">{user.following}</span>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold mt-1">Following</span>
          </div>
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-2xl font-bold text-white">{user.public_repos}</span>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold mt-1">Repos</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
