import React, { useState, useEffect } from 'react';
import { genreDatabase } from '../data/genreDatabase';
import { motion } from 'framer-motion';
import { Play, ExternalLink, RefreshCw, Share2, Music, Headphones } from 'lucide-react';

interface ResultsProps {
    scores: Record<string, number>;
    sliderValue: number;
    onRetake: () => void;
}

interface GenreResult {
    key: string;
    name: string;
    description: string;
    score: number;
}

const Results: React.FC<ResultsProps> = ({ scores, sliderValue, onRetake }) => {
    const [topGenres, setTopGenres] = useState<GenreResult[]>([]);
    const [selectedGenreKey, setSelectedGenreKey] = useState<string>('');

    // Process scores on mount
    useEffect(() => {
        // 1. Add slider scores
        const tempScores = { ...scores };
        let sliderScoreGenres = '';
        if (sliderValue < 33) sliderScoreGenres = 'indiefolk,hiphop,midwestemo,singersongwriter,punk,blues,classicrock,folk';
        else if (sliderValue > 66) sliderScoreGenres = 'ambient,techno,instrumentalrock,lofi,dub,postrock,drone,vaporwave,idm,phonk,cyberpunk,dubstep';
        else sliderScoreGenres = 'pop,indierock,rnb,soul,dreampop,funk,house,jpop,kpop,edm,futurebass,synthwave';

        sliderScoreGenres.split(',').forEach(genreKey => {
            if (genreDatabase[genreKey]) {
                tempScores[genreKey] = (tempScores[genreKey] || 0) + 1;
            }
        });

        // 2. Sort scores
        const sorted = Object.entries(tempScores)
            .filter(([, score]) => score > 0)
            .sort(([, scoreA], [, scoreB]) => scoreB - scoreA);

        // 3. Get top genres with details
        const results: GenreResult[] = sorted.slice(0, 3).map(([key, score]) => ({
            key,
            name: genreDatabase[key].name,
            description: genreDatabase[key].description,
            score
        }));

        // Fallback if no results
        if (results.length === 0) {
             results.push({
                 key: 'pop',
                 name: genreDatabase['pop'].name,
                 description: genreDatabase['pop'].description,
                 score: 1
             });
        }

        setTopGenres(results);
        setSelectedGenreKey(results[0].key); // Default to top result

    }, [scores, sliderValue]);

    if (topGenres.length === 0) return null; // Or loading state

    const primaryGenre = topGenres[0];
    const secondaryGenres = topGenres.slice(1);
    const selectedGenreData = genreDatabase[selectedGenreKey] || genreDatabase[primaryGenre.key];

    const getMemeEmoji = (vibe: string) => {
        switch(vibe) {
            case 'chill': return '😌';
            case 'upbeat': return '😎';
            case 'intense': return '🔥';
            case 'retro': return '✨';
            case 'experimental': return '🧠';
            case 'rock': return '🤘';
            default: return '🎶';
        }
    };

    const handleShare = async () => {
         const resultText = `My Vibe Check result is ${primaryGenre.name}! 🎧 I've found my sonic soulmate (kinda). Find yours here: ${window.location.href}`;
         if (navigator.share) {
             try {
                 await navigator.share({ title: 'My Vibe Check Result!', text: resultText, url: window.location.href });
             } catch (err) { console.error(err); }
         } else {
             navigator.clipboard.writeText(resultText);
             alert('Result copied to clipboard!');
         }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto"
        >
            <div className="bg-gray-900 bg-opacity-80 rounded-xl p-6 md:p-10 mb-12 border border-gray-800 shadow-2xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-white">Vibe Check Complete! Your Sound Is...</h2>

                {/* Primary Result Card */}
                <div
                    onClick={() => setSelectedGenreKey(primaryGenre.key)}
                    className={`
                        relative overflow-hidden rounded-2xl p-8 mb-8 cursor-pointer transition-all duration-300
                        ${selectedGenreKey === primaryGenre.key
                            ? 'bg-gray-800 ring-2 ring-teal-500 shadow-[0_0_30px_rgba(20,184,166,0.2)]'
                            : 'bg-gray-800 hover:bg-gray-750 border border-gray-700'}
                    `}
                >
                    <div className="absolute top-4 right-4 text-4xl animate-bounce">
                        {getMemeEmoji(genreDatabase[primaryGenre.key]?.vibe)}
                    </div>

                    <div className="flex flex-col md:flex-row items-center">
                        <div className="md:w-1/3 mb-6 md:mb-0 flex justify-center">
                            <div className={`w-40 h-40 bg-gradient-to-br ${genreDatabase[primaryGenre.key]?.color || 'from-gray-500 to-gray-700'} rounded-full flex items-center justify-center shadow-lg`}>
                                <Music size={64} className="text-white" />
                            </div>
                        </div>
                        <div className="md:w-2/3 text-center md:text-left md:pl-8">
                            <div className="inline-block bg-teal-500 text-black font-bold text-xs px-2 py-1 rounded mb-2 uppercase tracking-wide">
                                Perfect Match
                            </div>
                            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
                                {primaryGenre.name}
                            </h3>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                {primaryGenre.description}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Secondary Results */}
                {secondaryGenres.length > 0 && (
                    <div className="mb-12">
                        <h3 className="text-xl font-semibold mb-6 text-center md:text-left text-gray-400">You might also secretly love:</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {secondaryGenres.map((genre) => (
                                <div
                                    key={genre.key}
                                    onClick={() => setSelectedGenreKey(genre.key)}
                                    className={`
                                        p-6 rounded-xl cursor-pointer transition-all border border-gray-700
                                        ${selectedGenreKey === genre.key
                                            ? 'bg-gray-800 ring-2 ring-blue-500 transform scale-[1.02]'
                                            : 'bg-gray-800 bg-opacity-50 hover:bg-opacity-100'}
                                    `}
                                >
                                    <h4 className={`text-xl font-bold mb-2 ${selectedGenreKey === genre.key ? 'text-blue-400' : 'text-gray-200'}`}>
                                        {genre.name}
                                    </h4>
                                    <p className="text-sm text-gray-400 line-clamp-2">
                                        {genre.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Playlist Section */}
                <div className="border-t border-gray-800 pt-8">
                    <h3 className="text-2xl font-semibold mb-6 text-white flex items-center gap-2">
                        <Headphones className="text-teal-400" />
                        Your Official {selectedGenreData.name} Mix:
                    </h3>

                    <div className="space-y-3">
                        {selectedGenreData.tracks.slice(0, 5).map((track, idx) => (
                            <a
                                key={idx}
                                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${track.artist} ${track.title}`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block group"
                            >
                                <div className="bg-gray-800 hover:bg-gray-700 p-4 rounded-lg flex items-center transition-all border border-transparent hover:border-gray-600">
                                    <div className={`w-12 h-12 bg-gradient-to-br ${selectedGenreData.color} rounded flex items-center justify-center mr-4 flex-shrink-0 text-white shadow-md group-hover:scale-110 transition-transform`}>
                                        <Play size={20} fill="currentColor" />
                                    </div>
                                    <div className="overflow-hidden flex-grow">
                                        <h4 className="font-bold text-white truncate group-hover:text-teal-400 transition-colors">{track.title}</h4>
                                        <p className="text-gray-400 text-sm truncate">{track.artist}</p>
                                    </div>
                                    <ExternalLink size={16} className="text-gray-600 group-hover:text-white transition-colors ml-4" />
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
                <button
                    onClick={onRetake}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-purple-500/30"
                >
                    <RefreshCw size={20} /> Wait, Try Again!
                </button>
                <button
                    onClick={handleShare}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/30"
                >
                    <Share2 size={20} /> Share My Vibe
                </button>
            </div>
        </motion.div>
    );
};

export default Results;
