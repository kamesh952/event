import { useState, useRef, useEffect } from 'react';

export default function App() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (file) => {
    if (file.type !== 'application/pdf') {
      setError('Only PDF files are allowed');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size exceeds 5MB limit');
      return;
    }

    setFile(file);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please upload your resume');
      return;
    }

    if (!jobDescription.trim()) {
      setError('Please enter the job description');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock results
      setResults({
        matchScore: Math.floor(Math.random() * 40) + 60, // Random score between 60-100
        analysis: `
          <h2>Resume Analysis Summary</h2>
          <p>Your resume shows good alignment with the job requirements. Here's a detailed breakdown:</p>
          
          <h3>Strengths</h3>
          <ul>
            <li><strong>Experience:</strong> Your 5 years as a Frontend Developer matches well with the required qualifications.</li>
            <li><strong>Skills:</strong> You have all the core technical skills mentioned in the job description.</li>
          </ul>
          
          <h3>Areas for Improvement</h3>
          <ul>
            <li><strong>Keywords:</strong> Add more industry-specific keywords from the job description.</li>
            <li><strong>Metrics:</strong> Quantify your achievements with numbers where possible.</li>
          </ul>
          
          <div class="highlight">
            <strong>Recommendation:</strong> Tailor your summary to emphasize the specific technologies mentioned in the job posting.
          </div>
        `
      });
    } catch (err) {
      setError('An error occurred during analysis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100 font-sans">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            ResumeMatch AI
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Get instant feedback on how well your resume matches a job description with our advanced AI analysis
          </p>
        </header>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="bg-gray-800 bg-opacity-60 backdrop-blur-md rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all hover:-translate-y-1 hover:shadow-xl">
            {/* File Upload */}
            <div 
              onClick={() => fileInputRef.current.click()}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer mb-6 transition-all ${dragActive ? 'border-blue-500 bg-blue-500 bg-opacity-10 scale-[1.02]' : 'border-gray-600 hover:border-blue-500 bg-blue-500 bg-opacity-5'}`}
            >
              <div className="text-blue-500 mb-4 flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
              </div>
              <div className="text-xl font-medium mb-2">
                {file ? file.name : 'Upload your resume (PDF)'}
              </div>
              <div className="text-gray-400 text-sm">
                {file ? 'Click to change file' : 'Drag & drop or click to browse files (Max 5MB)'}
              </div>
              <input 
                type="file" 
                ref={fileInputRef}
                className="hidden"
                accept=".pdf"
                onChange={(e) => e.target.files[0] && handleFileChange(e.target.files[0])}
              />
            </div>

            {/* Job Description */}
            <div className="mb-6">
              <label htmlFor="jobDescription" className="block font-medium mb-2">
                Job Description
              </label>
              <textarea
                id="jobDescription"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full min-h-[200px] p-4 rounded-lg border border-gray-700 bg-gray-700 bg-opacity-50 text-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-y"
                placeholder="Paste the job description here..."
              />
              <div className="text-right text-sm text-gray-400 mt-1">
                <span>{jobDescription.length.toLocaleString()}</span> characters
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:from-blue-700 hover:to-indigo-800 transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
                  </svg>
                  Analyze Resume
                </>
              )}
            </button>
          </div>
        </form>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-lg">Analyzing your resume with AI...</p>
          </div>
        )}

        {/* Results */}
        {results && !isLoading && (
          <div className="bg-gray-800 bg-opacity-60 backdrop-blur-md rounded-xl p-6 border border-gray-700 mt-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 pb-4 border-b border-gray-700">
              <h2 className="text-2xl font-bold mb-2 md:mb-0">Analysis Results</h2>
              <div className="inline-flex items-center gap-2 bg-cyan-500 bg-opacity-10 px-6 py-3 rounded-full border border-cyan-400">
                Match Score: <span className="text-2xl font-bold text-cyan-400">{results.matchScore}%</span>
              </div>
            </div>

            <div className="bg-gray-800 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Detailed Analysis</h3>
              </div>
              <div 
                className="prose prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: results.analysis }}
              />
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="fixed top-4 right-4 bg-red-500 bg-opacity-90 text-white px-6 py-3 rounded-lg shadow-xl backdrop-blur-sm border border-red-400 animate-slide-in-down">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}