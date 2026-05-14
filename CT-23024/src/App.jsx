import { GoogleGenAI } from '@google/genai';
import { useSelector, useDispatch } from 'react-redux';
import { IoSparkles } from 'react-icons/io5';
import pluralize from 'pluralize';
import { HiClipboard, HiExclamationCircle, HiPencilAlt, HiCheck } from 'react-icons/hi';
import {
  setText,
  setSummary,
  setLoading,
  setError,
  setCopied,
  clearAll,
} from './store/summarizerSlice';

function App() {
  const dispatch = useDispatch();
  const { text, summary, loading, error, copied } = useSelector(
    (state) => state.summarizer
  );

  const countWords = (str) =>
    str.trim().split(/\s+/).filter((word) => word.length > 0).length;

  const countSentences = (str) =>
    str.split(/[.!?]+/).filter((sentence) => sentence.trim().length > 0).length;

  const pasteText = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      dispatch(setText(clipboardText));
    } catch (err) {
      dispatch(setError('Failed to paste from clipboard. Please use CTRL+V.'));
    }
  };

  const summarizeText = async () => {
    if (!text.trim()) return;

    dispatch(setLoading(true));
    dispatch(setError(null));
    dispatch(setSummary(''));

    try {
      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: 'Please provide a concise summary of the following text:\n\n' + text,
      });

      const responseText = response.text;
      dispatch(setSummary(responseText));

      await fetch('http://localhost:5000/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, summary: responseText }),
      });
    } catch (err) {
      dispatch(setError(err.message || 'Error while summarizing.'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      dispatch(setCopied(true));
      setTimeout(() => dispatch(setCopied(false)), 2000);
    } catch (err) {
      dispatch(setError('Failed to copy.'));
    }
  };

  const wordCount = countWords(text);
  const sentenceCount = countSentences(text);
  const summaryWordCount = countWords(summary);
  const summarySentenceCount = countSentences(summary);

  return (
    <div data-theme="light" className="min-h-screen bg-linear-to-br from-purple-100 via-blue-100 to-pink-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 flex items-center justify-center gap-3">
            <IoSparkles className="text-purple-600" /> AI Text Summarizer
          </h1>
          <p className="text-lg text-base-content/70">Web Engineering Project</p>
        </div>

        <div className="card bg-base-100 shadow-2xl max-w-5xl mx-auto">
          <div className="card-body p-8">
            <div className="mb-6">
              <div className="flex justify-between mb-3">
                <label className="text-lg font-semibold">📝 Enter your text</label>
                <div className="badge badge-ghost gap-2">
                  {wordCount} {pluralize('word', wordCount)} •{' '}
                  {sentenceCount} {pluralize('sentence', sentenceCount)}
                </div>
              </div>
              <textarea
                className="textarea textarea-primary w-full h-56"
                placeholder="Paste your text here..."
                value={text}
                onChange={(e) => dispatch(setText(e.target.value))}
              />
              <button onClick={pasteText} className="btn btn-sm btn-primary mt-3">
                <HiClipboard /> Paste
              </button>
            </div>

            {error && (
              <div className="alert alert-error mb-6">
                <HiExclamationCircle />
                <span>{error}</span>
              </div>
            )}

            <div className="flex justify-end gap-3 mb-6">
              <button className="btn btn-secondary" onClick={() => dispatch(clearAll())} disabled={loading}>
                Clear
              </button>
              <button className="btn btn-primary" onClick={summarizeText} disabled={loading}>
                {loading ? 'Summarizing...' : 'Summarize'}
              </button>
            </div>

            {summary && (
              <>
                <div className="divider"></div>
                <div>
                  <div className="flex justify-between mb-4">
                    <h2 className="text-2xl font-bold">✅ Summary</h2>
                    <div className="badge badge-ghost gap-2">
                      {summaryWordCount} {pluralize('word', summaryWordCount)} •{' '}
                      {summarySentenceCount} {pluralize('sentence', summarySentenceCount)}
                    </div>
                    <button onClick={copyToClipboard} className="btn btn-success btn-sm">
                      {copied ? <><HiCheck /> Copied!</> : <><HiClipboard /> Copy</>}
                    </button>
                  </div>
                  <div className="alert alert-success">
                    <p className="whitespace-pre-wrap">{summary}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="text-center mt-10 text-base-content/60">
          CT-23005 Rania Imran, CT-23007 Javeria Ziad, CT-23024 Fatima Khan
        </div>
      </div>
    </div>
  );
}

export default App;