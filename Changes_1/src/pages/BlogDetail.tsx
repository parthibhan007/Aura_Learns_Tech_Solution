import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Tag, Share2 } from 'lucide-react';
import { BLOG_POSTS } from '../lib/data';

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find(p => p.slug === slug);
  const related = BLOG_POSTS.filter(p => p.slug !== slug).slice(0, 3);

  if (!post) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold mb-4">Article Not Found</h2>
        <Link to="/blog" className="btn-primary">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Banner */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/50 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-4 pb-10 w-full">
            <Link to="/blog" className="inline-flex items-center gap-2 text-blue-300 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft size={16} /> Back to Blog
            </Link>
            <span className="inline-block px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-semibold mb-3">{post.category}</span>
            <h1 className="text-2xl md:text-4xl font-display font-bold text-white leading-tight">{post.title}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-8 pb-8 border-b border-gray-100 dark:border-gray-700">
          <span className="flex items-center gap-1.5"><Calendar size={14} /> {post.created_at}</span>
          <span className="flex items-center gap-1.5"><Clock size={14} /> {post.read_time}</span>
          <span>By <strong className="text-gray-700 dark:text-gray-300">{post.author_name}</strong></span>
          <div className="flex items-center gap-1.5 flex-wrap ml-auto">
            <Tag size={13} />
            {post.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-xs font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Excerpt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose dark:prose-invert max-w-none"
        >
          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6 font-medium">{post.excerpt}</p>

          <div className="space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              In today's rapidly evolving technology landscape, staying updated with the latest trends and best practices is crucial for career growth. This comprehensive guide will walk you through everything you need to know about {post.title.toLowerCase()}.
            </p>
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Why This Matters in 2026</h2>
            <p>
              The technology industry is evolving at an unprecedented pace. With AI, cloud computing, and advanced frameworks becoming mainstream, professionals who stay ahead of these trends have a significant competitive advantage. Whether you're a beginner or an experienced developer, understanding these concepts is essential for career progression.
            </p>
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Key Takeaways</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Master the fundamentals before diving into advanced topics</li>
              <li>Practice with real-world projects to solidify your understanding</li>
              <li>Build a strong portfolio that showcases your skills</li>
              <li>Network with industry professionals and join communities</li>
              <li>Never stop learning — the tech industry rewards continuous growth</li>
            </ul>
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Getting Started</h2>
            <p>
              At AuraLearns, we've helped thousands of students master these skills through our structured training programs. Our industry-expert trainers bring real-world experience to every session, ensuring you learn not just the theory but also the practical applications that matter in your career.
            </p>
            <div className="bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-6 border border-primary-100 dark:border-primary-800">
              <h3 className="font-bold text-primary-900 dark:text-primary-300 mb-2">Ready to Master This?</h3>
              <p className="text-primary-800 dark:text-primary-400 text-sm mb-4">Join AuraLearns and get hands-on training from industry experts. We offer flexible batch timings and 100% placement support.</p>
              <Link to="/courses" className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors">
                Explore Courses
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Share */}
        <div className="flex items-center gap-3 mt-10 pt-8 border-t border-gray-100 dark:border-gray-700">
          <Share2 size={16} className="text-gray-500" />
          <span className="text-sm text-gray-500 font-medium">Share this article:</span>
          {['Twitter', 'LinkedIn', 'Facebook'].map(platform => (
            <a
              key={platform}
              href="#"
              className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm text-gray-600 dark:text-gray-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
            >
              {platform}
            </a>
          ))}
        </div>

        {/* Related Posts */}
        <div className="mt-14">
          <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">Related Articles</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {related.map(p => (
              <Link key={p.id} to={`/blog/${p.slug}`} className="group block bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-700 transition-all">
                <img src={p.image_url} alt={p.title} className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="p-4">
                  <span className="text-xs text-primary-600 dark:text-primary-400 font-semibold">{p.category}</span>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mt-1 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
