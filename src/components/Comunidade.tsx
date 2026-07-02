import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Post } from '../types';
import GlassCard from './ui/GlassCard';
import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import { Heart, Bell, Plus, Image as ImageIcon, Send, MessageCircle } from 'lucide-react';

interface ComunidadeProps {
  posts: Post[];
  onLikePost: (postId: string) => void;
  onAddPost: (post: Omit<Post, 'id' | 'likes' | 'commentsCount' | 'comments'>) => void;
  onAddComment: (postId: string, comment: string) => void;
}

export default function Comunidade({ posts, onLikePost, onAddPost, onAddComment }: ComunidadeProps) {
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80');
  
  // Track which post has expanded comments sheet
  const [activeCommentsPostId, setActiveCommentsPostId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  // Post image attachment presets
  const postImagePresets = [
    { label: '🏋️ Treino de Força', url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80' },
    { label: '🥗 Café Saudável', url: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=600&auto=format&fit=crop&q=80' },
    { label: '🏃 Corrida ao Ar Livre', url: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&auto=format&fit=crop&q=80' },
    { label: '🧘 Yoga e Alongamento', url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=80' },
    { label: '👥 Grupo de Treino', url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&auto=format&fit=crop&q=80' }
  ];

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    onAddPost({
      authorName: 'Alex Johnson',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      timeAgo: 'Postado agora',
      content: newPostContent,
      image: newPostImage,
    });

    // Reset and close
    setNewPostContent('');
    setShowNewPostModal(false);
  };

  const handleCommentSubmit = (postId: string) => {
    if (!newCommentText.trim()) return;
    onAddComment(postId, newCommentText);
    setNewCommentText('');
  };

  return (
    <div className="space-y-6 pb-20">
      {/* 1. COMPACT GLASS HEADER WITH NOTIFICATION BELL */}
      <SectionHeader
        title="Feed da Comunidade"
        action={
          <button
            className="p-2 text-purple-400 hover:text-purple-300 rounded-xl bg-white/5 hover:bg-white/10 transition-all relative cursor-pointer"
            id="feed-notif-btn"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping" />
          </button>
        }
      />

      {/* 2. FEED OF POSTS */}
      <div className="space-y-6">
        {posts.map((post) => (
          <GlassCard
            key={post.id}
            padding="md"
            className="space-y-4"
            id={`post-card-${post.id}`}
          >
            {/* Author details header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={post.authorAvatar}
                  alt={post.authorName}
                  className="w-10 h-10 rounded-full border border-white/10 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{post.authorName}</h4>
                  <span className="text-[10px] text-gray-500">{post.timeAgo}</span>
                </div>
              </div>
            </div>

            {/* Content Text */}
            <p className="text-xs text-gray-300 leading-relaxed whitespace-pre-line">
              {post.content}
            </p>

            {/* Post Image Attachment with beautiful neon outline */}
            {post.image && (
              <div className="relative rounded-2xl overflow-hidden border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.15)] group">
                <img
                  src={post.image}
                  alt="Post Attachment"
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
            )}

            {/* Interaction Footer (Likes & Comments counts) */}
            <div className="flex items-center gap-6 pt-2 border-t border-white/5">
              {/* Like action */}
              <button
                onClick={() => onLikePost(post.id)}
                className={`flex items-center gap-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  post.likedByUser ? 'text-pink-400' : 'text-gray-400 hover:text-white'
                }`}
                id={`like-btn-${post.id}`}
              >
                <Heart size={16} fill={post.likedByUser ? 'currentColor' : 'none'} className={post.likedByUser ? 'scale-110' : ''} />
                <span>{post.likes} <span className="font-normal text-gray-500">Curtidas</span></span>
              </button>

              {/* Comments action */}
              <button
                onClick={() => setActiveCommentsPostId(activeCommentsPostId === post.id ? null : post.id)}
                className={`flex items-center gap-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  activeCommentsPostId === post.id ? 'text-cyan-400' : 'text-gray-400 hover:text-white'
                }`}
                id={`comments-toggle-btn-${post.id}`}
              >
                <MessageCircle size={16} />
                <span>{post.commentsCount} <span className="font-normal text-gray-500">Comentários</span></span>
              </button>
            </div>

            {/* COMMENTS SHEET SECTION */}
            <AnimatePresence>
              {activeCommentsPostId === post.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="pt-4 border-t border-white/5 space-y-3 overflow-hidden"
                >
                  <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold block mb-2">Comentários Recentes</span>
                  
                  {/* List comments */}
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {post.comments.map((comment, cIdx) => (
                      <div key={cIdx} className="bg-white/3 rounded-xl p-3 text-xs border border-white/5 flex gap-2">
                        <div className="font-semibold text-purple-300">Amigo:</div>
                        <div className="text-gray-300">{comment}</div>
                      </div>
                    ))}
                    {post.comments.length === 0 && (
                      <p className="text-[10px] text-gray-500 italic">Seja o primeiro a comentar!</p>
                    )}
                  </div>

                  {/* Add a comment */}
                  <div className="flex gap-2 pt-2">
                    <input
                      type="text"
                      placeholder="Escreva um comentário..."
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCommentSubmit(post.id);
                      }}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                    />
                    <button
                      onClick={() => handleCommentSubmit(post.id)}
                      className="p-2 bg-cyan-500 hover:bg-cyan-400 text-white rounded-xl transition-all cursor-pointer"
                      id={`send-comment-btn-${post.id}`}
                    >
                      <Send size={14} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        ))}
      </div>

      {/* FLOATING TRIGGER BUTTON "Nova Postagem" — positioned above bottom nav */}
      <div className="fixed bottom-28 right-6 z-30">
        <Button
          size="lg"
          icon={<Plus size={18} />}
          onClick={() => setShowNewPostModal(true)}
          className="rounded-full shadow-[0_0_20px_rgba(168,85,247,0.5)] glow-btn-purple bg-gradient-to-r from-purple-500 to-fuchsia-500"
          id="nova-postagem-floating-btn"
        >
          Nova Postagem
        </Button>
      </div>

      {/* NEW POST MODAL DIALOG OVERLAY */}
      <AnimatePresence>
        {showNewPostModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#07090e]/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="w-full max-w-md glass-panel rounded-3xl p-6 relative overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white font-display">Criar Nova Postagem</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowNewPostModal(false)}
                >
                  Fechar
                </Button>
              </div>

              <form onSubmit={handlePostSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-purple-400 font-bold tracking-wide">O que você está pensando?</label>
                  <textarea
                    required
                    rows={4}
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Compartilhe seu progresso, conquistas ou refeições saudáveis..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 resize-none leading-relaxed"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-purple-400 font-bold flex items-center gap-1 tracking-wide">
                    <ImageIcon size={12} /> Selecionar Foto de Capa
                  </label>
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto pb-1">
                    {postImagePresets.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() => setNewPostImage(preset.url)}
                        className={`p-2.5 rounded-xl text-[10px] text-left transition-all border block ${
                          newPostImage === preset.url
                            ? 'bg-purple-500/20 text-purple-300 border-purple-500/50'
                            : 'bg-white/3 text-gray-400 border-transparent hover:bg-white/5'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <Button variant="secondary" size="md" type="button" onClick={() => setShowNewPostModal(false)}>
                    Cancelar
                  </Button>
                  <Button variant="primary" size="md" type="submit">
                    Publicar Post
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
