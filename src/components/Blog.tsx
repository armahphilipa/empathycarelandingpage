import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { collection, getDocs, orderBy, query, limit } from 'firebase/firestore';
import { db } from '../firebase/config';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
}

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  // Default blog posts (fallback if Firebase is not configured)
  const defaultPosts: BlogPost[] = [
    {
      id: '1',
      title: 'The Future of Telemedicine: How Technology is Revolutionizing Healthcare',
      excerpt: 'Explore how telemedicine is transforming patient care, making healthcare more accessible, and improving outcomes through innovative digital solutions.',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-15',
      readTime: '5 min read',
      image: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'Technology'
    },
    {
      id: '2',
      title: 'Understanding Heart Health: Prevention Tips for a Stronger Cardiovascular System',
      excerpt: 'Learn essential strategies for maintaining heart health, including diet recommendations, exercise routines, and lifestyle changes that can prevent heart disease.',
      author: 'Dr. Michael Chen',
      date: '2024-01-12',
      readTime: '7 min read',
      image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'Cardiology'
    },
    {
      id: '3',
      title: 'Mental Health Matters: Breaking the Stigma and Seeking Help',
      excerpt: 'Addressing the importance of mental health awareness, understanding common conditions, and encouraging people to seek professional help when needed.',
      author: 'Dr. Emily Rodriguez',
      date: '2024-01-10',
      readTime: '6 min read',
      image: 'https://images.pexels.com/photos/7176305/pexels-photo-7176305.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'Mental Health'
    },
    {
      id: '4',
      title: 'Pediatric Care: Ensuring Your Child\'s Healthy Development',
      excerpt: 'A comprehensive guide for parents on childhood development milestones, vaccination schedules, and when to consult with pediatric specialists.',
      author: 'Dr. Lisa Wang',
      date: '2024-01-08',
      readTime: '8 min read',
      image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'Pediatrics'
    },
    {
      id: '5',
      title: 'Orthopedic Innovations: Advanced Treatments for Joint and Bone Health',
      excerpt: 'Discover the latest advances in orthopedic medicine, from minimally invasive procedures to cutting-edge joint replacement technologies.',
      author: 'Dr. James Wilson',
      date: '2024-01-05',
      readTime: '9 min read',
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'Orthopedics'
    },
    {
      id: '6',
      title: 'Nutrition and Wellness: Building Healthy Habits for Life',
      excerpt: 'Expert advice on creating sustainable nutrition plans, understanding dietary requirements, and building healthy eating habits for long-term wellness.',
      author: 'Dr. David Thompson',
      date: '2024-01-03',
      readTime: '4 min read',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'Nutrition'
    }
  ];

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(
          collection(db, 'blogs'),
          orderBy('createdAt', 'desc'),
          limit(6)
        );
        const querySnapshot = await getDocs(q);
        const postsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as BlogPost[];
        
        if (postsData.length > 0) {
          setPosts(postsData);
        } else {
          setPosts(defaultPosts);
        }
      } catch (error) {
        console.log('Using default blog posts');
        setPosts(defaultPosts);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-300 rounded w-48 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-96 mx-auto"></div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-gray-300 h-48 rounded-2xl mb-4"></div>
                <div className="h-4 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
            Health Insights
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Latest Health Articles & News
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with the latest healthcare insights, medical breakthroughs, 
            and wellness tips from our expert medical team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article 
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
                
                <button className="group/btn flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300">
                  Read More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </article>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;