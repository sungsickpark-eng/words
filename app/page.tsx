'use client';

import { useState } from 'react';
import './globals.css';

interface WordCount {
  word: string;
  count: number;
}

interface AnalysisResult {
  success: boolean;
  url: string;
  stats: {
    totalWords: number;
    uniqueWords: number;
    koreanWords: number;
    englishWords: number;
  };
  words: WordCount[];
}

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  const analyzeWebsite = async () => {
    if (!url.trim()) {
      setError('URL을 입력해주세요.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || '분석에 실패했습니다.');
      }
    } catch (err) {
      setError('서버 오류가 발생했습니다.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      analyzeWebsite();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🔍 웹사이트 단어 분석기
          </h1>
          <p className="text-lg text-gray-600">
            웹사이트 URL을 입력하면 사용된 단어들을 분석해드립니다
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex gap-4">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="예: example.com 또는 https://example.com"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
              disabled={loading}
            />
            <button
              onClick={analyzeWebsite}
              disabled={loading}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? '분석 중...' : '분석하기'}
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700">{error}</p>
            </div>
          )}
        </div>

        {/* Results Section */}
        {result && (
          <div className="space-y-6">
            {/* Statistics */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                📊 통계
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">전체 단어</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {result.stats.totalWords.toLocaleString()}
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">고유 단어</p>
                  <p className="text-3xl font-bold text-green-600">
                    {result.stats.uniqueWords.toLocaleString()}
                  </p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">한글 단어</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {result.stats.koreanWords.toLocaleString()}
                  </p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">영어 단어</p>
                  <p className="text-3xl font-bold text-orange-600">
                    {result.stats.englishWords.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Word Frequency Table */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                📝 단어 빈도 (상위 100개)
              </h2>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                        순위
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                        단어
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                        빈도
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                        비율
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {result.words.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {index + 1}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {item.word}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {item.count}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          <div className="flex items-center">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2 max-w-[100px]">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{
                                  width: `${(item.count / result.words[0].count) * 100}%`,
                                }}
                              ></div>
                            </div>
                            <span>
                              {((item.count / result.stats.totalWords) * 100).toFixed(2)}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600">
          <p className="text-sm">
            웹사이트의 텍스트 콘텐츠를 분석하여 가장 많이 사용된 단어를 보여줍니다
          </p>
        </div>
      </div>
    </div>
  );
}
