'use client';

import { useState } from 'react';

export default function ProgressReportPage() {
  const [studentName, setStudentName] = useState('');
  const [activities, setActivities] = useState('');
  const [assessments, setAssessments] = useState('');
  const [grade, setGrade] = useState('Grade 5');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!studentName.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'user',
              content: `You are an expert elementary/middle school teacher writing student progress reports. Generate a constructive, balanced progress report.

**Student Name:** ${studentName}
**Grade Level:** ${grade}
**Class Activities & Participation:**
${activities || 'No additional information provided.'}
**Assessment Results:**
${assessments || 'No assessment data provided.'}

Generate:

## Progress Report: ${studentName}

### Academic Performance Summary
[A balanced 2-3 paragraph overview of the student's performance across subjects]

### Strengths
- **Academic Strengths:**
  - [Strength 1]
  - [Strength 2]
  - [Strength 3]
- **Social-Emotional Strengths:**
  - [Strength 1]
  - [Strength 2]

### Areas for Growth
- **Academic Areas to Develop:**
  - [Area 1 with specific example]
  - [Area 2 with specific suggestion]
- **Behavioral/Social Growth Areas:**
  - [Area 1 with specific suggestion]

### Progress This Period
- [Specific achievement 1]
- [Specific achievement 2]
- [Growth area that showed improvement]

### Recommendations for Parents/Guardians
1. [Specific actionable recommendation]
2. [Specific actionable recommendation]
3. [Specific actionable recommendation]

### Support Resources
- [Suggested activities or resources to reinforce learning]

### Subject-Specific Notes
[If assessment data provided, note performance by subject area]

Write in professional but warm tone. Be specific and constructive, not generic. Avoid overly negative language. Focus on growth and potential.`
            }
          ],
          max_tokens: 3000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || data.error || 'Generation failed.');
    } catch (err: unknown) {
      setOutput('Error: ' + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-block text-5xl mb-4">📊</div>
          <h1 className="text-4xl font-bold text-lime-400 mb-2">Student Progress Report</h1>
          <p className="text-gray-400">Generate constructive progress reports from activities and assessments</p>
        </div>

        <form onSubmit={generate} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Student Name</label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Student's full name"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-500/60 focus:border-lime-500 transition"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Grade Level</label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/60 focus:border-lime-500 transition"
              >
                {['Kindergarten', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'].map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Class Activities & Participation</label>
            <textarea
              value={activities}
              onChange={(e) => setActivities(e.target.value)}
              placeholder="Describe class activities, participation, projects completed, behavior observations..."
              rows={5}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-500/60 focus:border-lime-500 transition resize-y"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Assessment Results</label>
            <textarea
              value={assessments}
              onChange={(e) => setAssessments(e.target.value)}
              placeholder="Test scores, quiz results, project grades, reading levels, skills assessments..."
              rows={5}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-500/60 focus:border-lime-500 transition resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-lime-600 hover:bg-lime-500 disabled:bg-lime-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition duration-200"
          >
            {loading ? 'Generating Report...' : 'Generate Progress Report'}
          </button>
        </form>

        {output && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-lime-400 mb-4">Progress Report</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed bg-gray-950/50 rounded-xl p-4 overflow-x-auto">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
