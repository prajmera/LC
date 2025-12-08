import { useState } from 'react';
import { X, Copy, Check, Code } from 'lucide-react';

interface EmbedModalProps {
  isOpen: boolean;
  onClose: () => void;
  embedCode: string;
}

export default function EmbedModal({ isOpen, onClose, embedCode }: EmbedModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Code className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold">Embed calculator on your site</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">How to embed</h3>
            <ol className="list-decimal list-inside space-y-2 text-base">
              <li>Copy the code below</li>
              <li>Paste it into your website's HTML where you want the calculator to appear</li>
              <li>The calculator will automatically resize to fit your page</li>
            </ol>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">Embed code</h3>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy code
                  </>
                )}
              </button>
            </div>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
              <code className="text-sm font-mono">{embedCode}</code>
            </pre>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h4 className="font-semibold mb-2">Preview</h4>
            <div className="bg-white p-4 rounded border border-gray-300">
              <div className="text-center text-gray-500 py-8">
                Calculator would appear here on your website
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">White-label options</h4>
            <p className="text-sm text-gray-700 mb-3">
              Customize the calculator to match your brand. Contact us for white-label licensing.
            </p>
            <div className="flex gap-3 flex-wrap">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded" />
                Hide branding
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded" />
                Custom colors
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded" />
                Custom domain
              </label>
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t">
            <button onClick={onClose} className="govuk-button-secondary">
              Close
            </button>
            <button className="govuk-button">
              Request white-label license
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
