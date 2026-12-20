import React, { useState, useEffect } from 'react';
import { 
  X, MessageSquare, Star, Send, User, Clock, 
  CheckCircle2, AlertCircle, Sparkles, MessageCircle, LogIn 
} from 'lucide-react';

export default function FeedbackSection({ 
  isOpen, 
  onClose, 
  currentUser, 
  authToken, 
  onOpenAuth,
  apiBase = 'http://localhost:8000' 
}) {
  const [feedbackList, setFeedbackList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // New feedback form
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState('General');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Comment input state for each feedback item: { [feedbackId]: string }
  const [commentInputs, setCommentInputs] = useState({});
  const [activeCommentBox, setActiveCommentBox] = useState(null);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchFeedback();
    }
  }, [isOpen]);

  const fetchFeedback = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`${apiBase}/api/feedback`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Failed to fetch feedback');
      setFeedbackList(data.feedback || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth('login');
      return;
    }
    if (message.trim().length < 3) {
      setError('Please provide feedback with at least 3 characters.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`${apiBase}/api/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          rating,
          category,
          message: message.trim()
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Failed to submit feedback');
      setMessage('');
      setSuccessMsg('Your feedback has been published! Thank you.');
      setTimeout(() => setSuccessMsg(null), 3000);
      fetchFeedback();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddComment = async (feedbackId) => {
    if (!currentUser) {
      onOpenAuth('login');
      return;
    }
    const text = commentInputs[feedbackId]?.trim();
    if (!text) return;

    setIsSubmittingComment(true);
    try {
      const res = await fetch(`${apiBase}/api/feedback/${feedbackId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ comment_text: text })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Failed to add comment');
      setCommentInputs(prev => ({ ...prev, [feedbackId]: '' }));
      setActiveCommentBox(null);
      fetchFeedback();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-3xl p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-2xl relative max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
          <div className="w-12 h-12 rounded-2xl bg-[#1F06AC]/10 border border-[#1F06AC]/20 text-[#1F06AC] flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-[#1F06AC]">Community Feedback & Reviews</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Real feedback from students and researchers using AbroBuddy.
            </p>
          </div>
        </div>

        {/* Feedback Alert Messages */}
        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex-1 overflow-y-auto space-y-6 pr-1">
          {/* Submission Form Section */}
          <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#1F06AC]" />
              <span>Share Your Platform Feedback</span>
            </h3>

            {currentUser ? (
              <form onSubmit={handleFeedbackSubmit} className="space-y-3">
                <div className="flex flex-wrap items-center gap-4">
                  {/* Rating selection */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Rating</label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star className={`w-5 h-5 ${star <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Category Selection */}
                  <div className="flex-1 min-w-[160px]">
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Feedback Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#1F06AC]"
                    >
                      <option value="General">General Platform</option>
                      <option value="Financial Planning">Financial Planning Engine</option>
                      <option value="University Data">University & Course Data</option>
                      <option value="Decision Intelligence">Decision Intelligence & Reports</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Your Comments</label>
                  <textarea
                    rows={2}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your experience using AbroBuddy..."
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1F06AC]"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 rounded-xl bg-[#1F06AC] hover:bg-[#1F06AC]/90 text-white font-bold text-xs shadow-md shadow-[#1F06AC]/20 transition-all flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Publish Feedback</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-4 text-center">
                <p className="text-xs text-slate-600 mb-3">
                  Visitors can read all published reviews below. Sign in to post your own feedback and comments.
                </p>
                <button
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1F06AC]/10 text-[#1F06AC] hover:bg-[#1F06AC] hover:text-white border border-[#1F06AC]/20 text-xs font-semibold transition-all"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In to Leave Feedback</span>
                </button>
              </div>
            )}
          </div>

          {/* Feedback List Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Published Submissions ({feedbackList.length})
            </h3>

            {isLoading ? (
              <div className="py-8 text-center text-slate-500 text-xs">
                <div className="w-6 h-6 border-2 border-[#1F06AC] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                Loading community feedback...
              </div>
            ) : feedbackList.length === 0 ? (
              <div className="py-8 text-center text-slate-500 text-xs">
                <MessageSquare className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="font-semibold text-slate-700">No community feedback yet</p>
                <p className="mt-1">Be the first to share your evaluation!</p>
              </div>
            ) : (
              feedbackList.map((fb) => (
                <div key={fb.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#1F06AC]/10 border border-[#1F06AC]/20 flex items-center justify-center font-bold text-xs text-[#1F06AC]">
                        {fb.user_name?.charAt(0)?.toUpperCase() || 'U'}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs">{fb.user_name}</h4>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500">
                          <span>{fb.category}</span>
                          <span>•</span>
                          <span>{new Date(fb.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${s <= fb.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed pl-1">
                    "{fb.message}"
                  </p>

                  {/* Comments Section */}
                  {fb.comments && fb.comments.length > 0 && (
                    <div className="pt-2 pl-4 border-l-2 border-slate-200 space-y-2">
                      {fb.comments.map((c) => (
                        <div key={c.id} className="text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                          <div className="flex items-center justify-between text-[11px] mb-1">
                            <span className="font-bold text-[#1F06AC]">{c.user_name}</span>
                            <span className="text-slate-500 text-[10px]">{new Date(c.created_at).toLocaleDateString()}</span>
                          </div>
                          <p className="text-slate-700 text-[11px]">{c.comment_text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Comment toggle / input */}
                  <div className="pt-1 flex items-center justify-between text-xs">
                    <button
                      onClick={() => setActiveCommentBox(activeCommentBox === fb.id ? null : fb.id)}
                      className="text-slate-500 hover:text-[#1F06AC] transition-colors flex items-center gap-1 text-[11px] font-semibold"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{activeCommentBox === fb.id ? 'Cancel' : 'Reply / Comment'}</span>
                    </button>
                  </div>

                  {activeCommentBox === fb.id && (
                    <div className="pt-2 flex items-center gap-2">
                      <input
                        type="text"
                        value={commentInputs[fb.id] || ''}
                        onChange={(e) => setCommentInputs({ ...commentInputs, [fb.id]: e.target.value })}
                        placeholder={currentUser ? "Write a comment..." : "Sign in to comment"}
                        className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1F06AC]"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddComment(fb.id);
                        }}
                      />
                      <button
                        onClick={() => handleAddComment(fb.id)}
                        disabled={isSubmittingComment}
                        className="px-3 py-1.5 rounded-xl bg-[#1F06AC] hover:bg-[#1F06AC]/90 text-white font-bold text-xs transition-colors disabled:opacity-50"
                      >
                        Post
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
