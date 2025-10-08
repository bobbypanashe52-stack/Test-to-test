import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';
import { supabase, type NewsletterSubscriber } from '../lib/supabase';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert([{ email }]);

      if (error) {
        if (error.code === '23505') {
          setErrorMessage('This email is already subscribed!');
        } else {
          setErrorMessage('Failed to subscribe. Please try again.');
        }
        setStatus('error');
        return;
      }

      setStatus('success');
      setEmail('');

      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error('Error subscribing:', error);
      setStatus('error');
      setErrorMessage('Failed to subscribe. Please try again.');
    }
  };

  return (
    <div className="bg-gradient-to-r from-green-600 to-emerald-600 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-white p-3 rounded-full">
              <Mail className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-4">
            Subscribe to Our Newsletter
          </h2>

          <p className="text-green-50 text-lg mb-8 max-w-2xl mx-auto">
            We send farming tips to your email every week. You get special deals too.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                disabled={status === 'loading' || status === 'success'}
              />

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {status === 'loading' ? 'Subscribing...' : status === 'success' ? 'Subscribed!' : 'Subscribe'}
              </button>
            </div>

            {status === 'success' && (
              <div className="mt-4 flex items-center justify-center gap-2 text-white">
                <CheckCircle className="w-5 h-5" />
                <span>You signed up! Look at your email now.</span>
              </div>
            )}

            {status === 'error' && (
              <div className="mt-4 text-red-100 bg-red-500 bg-opacity-20 px-4 py-2 rounded-lg">
                {errorMessage}
              </div>
            )}
          </form>

          <p className="text-green-50 text-sm mt-6">
            We keep your email safe. You can stop emails anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
