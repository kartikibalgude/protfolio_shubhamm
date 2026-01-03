"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import GlassmorphismCard from "@/components/glassmorphism-card";
import MouseMoveEffect from "@/components/mouse-move-effect";
import { 
  Play, 
  Clock, 
  User, 
  ArrowRight, 
  Loader2, 
  Star,
  Heart,
  Eye,
  Sparkles,
  Film,
  Camera
} from "lucide-react";
import {
  getVideoProjectsByCategory,
  getVideoCategoriesWithCountIncludingAll,
} from "@/lib/helper";
import type { VideoProject } from "@/types/videos";

const categories = getVideoCategoriesWithCountIncludingAll();

// Enhanced animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [displayedProjects, setDisplayedProjects] = useState<VideoProject[]>([]);
  const [allProjects, setAllProjects] = useState<VideoProject[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const ITEMS_PER_PAGE = 9;

  useEffect(() => {
    const projects = getVideoProjectsByCategory(selectedCategory);
    setAllProjects(projects);
    setDisplayedProjects(projects.slice(0, ITEMS_PER_PAGE));
    setCurrentPage(1);
    setHasMore(projects.length > ITEMS_PER_PAGE);
  }, [selectedCategory]);

  const loadMoreProjects = useCallback(() => {
    if (loading || !hasMore) return;

    setLoading(true);
    setTimeout(() => {
      const nextPage = currentPage + 1;
      const startIndex = (nextPage - 1) * ITEMS_PER_PAGE;
      const endIndex = startIndex + ITEMS_PER_PAGE;
      const newProjects = allProjects.slice(startIndex, endIndex);

      setDisplayedProjects((prev) => [...prev, ...newProjects]);
      setCurrentPage(nextPage);
      setHasMore(endIndex < allProjects.length);
      setLoading(false);
    }, 500);
  }, [currentPage, allProjects, loading, hasMore]);

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      <MouseMoveEffect />
      
      {/* Animated Background Elements - Professional Black Theme */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-gray-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gray-400/8 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* 🎬 Enhanced Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-4">
        {/* Floating Icons */}
        <motion.div 
          className="absolute top-20 left-20 opacity-20"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0] 
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        >
          <Film size={40} className="text-gray-400" />
        </motion.div>
        
        <motion.div 
          className="absolute top-32 right-32 opacity-20"
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0] 
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1 
          }}
        >
          <Camera size={36} className="text-gray-400" />
        </motion.div>

        <motion.div 
          className="absolute bottom-32 left-16 opacity-20"
          animate={{ 
            x: [0, 15, 0],
            y: [0, -10, 0] 
          }}
          transition={{ 
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2 
          }}
        >
          <Sparkles size={32} className="text-gray-400" />
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-300 mb-8 leading-tight"
          >
            Crafting Stories
            <br />
            <span className="text-gradient bg-gradient-to-r from-gray-200 via-white to-gray-300 bg-clip-text text-transparent">
              Through the Lens
            </span>
            <motion.span
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block ml-4"
            >
              🎬
            </motion.span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative mb-12"
          >
            <p className="text-gray-300 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
              A cinematic vision brought to life—<span className="text-gray-100 font-semibold">frame by frame</span>. 
              <br />I'm here to make your story <span className="text-white font-semibold">unforgettable</span>.
            </p>
            
            {/* Animated underline */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="h-1 w-32 bg-gradient-to-r from-gray-500 to-white mx-auto mt-4 rounded-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link href="#projects">
              <Button className="group relative bg-gradient-to-r from-gray-800 to-black text-white font-bold px-8 py-4 rounded-full text-lg cursor-pointer transition-all duration-300 hover:from-gray-700 hover:to-gray-900 hover:scale-105 hover:shadow-2xl hover:shadow-white/10 border border-gray-700">
                <span className="relative z-10 flex items-center">
                  <Eye className="mr-2 group-hover:scale-110 transition-transform" />
                  View My Work
                </span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/10 to-gray-300/10 opacity-0 group-hover:opacity-20 transition-opacity" />
              </Button>
            </Link>

            <Link href="/contact">
              <Button className="group relative bg-white text-black font-bold px-8 py-4 rounded-full text-lg cursor-pointer transition-all duration-300 hover:bg-gray-100 hover:scale-105 hover:shadow-2xl hover:shadow-white/20">
                <span className="relative z-10 flex items-center">
                  <Heart className="mr-2 group-hover:scale-110 transition-transform" />
                  Hire Me
                </span>
                <div className="absolute inset-0 rounded-full bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-16 bg-gradient-to-b from-transparent via-white to-transparent rounded-full"
          />
        </motion.div>
      </section>

      {/* 🎛 Enhanced Projects Section */}
      <section id="projects" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div variants={itemVariants}>
              <Badge className="mb-4 bg-gray-800/50 text-gray-300 border-gray-700">
                <Star className="mr-1 h-3 w-3" />
                Featured Work
              </Badge>
            </motion.div>
            
            <motion.h2 
              variants={itemVariants}
              className="text-5xl md:text-6xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300"
            >
              My Cinematic
              <span className="block text-gradient bg-gradient-to-r from-gray-100 to-white bg-clip-text text-transparent">
                Masterpieces
              </span>
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className="text-gray-300 text-xl max-w-4xl mx-auto leading-relaxed"
            >
              Each frame, each cut — meticulously designed to leave a <span className="text-gray-100 font-semibold">lasting impression</span>.
              <br />Discover the artistry behind every project.
            </motion.p>
          </motion.div>

          {/* 🎬 Enhanced Categories */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {categories.map(({ category, count }, index) => (
              <motion.div key={category} variants={itemVariants}>
                <Button
                  onClick={() => setSelectedCategory(category)}
                  className={`group relative overflow-hidden border-2 cursor-pointer transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-white text-black border-gray-300 shadow-lg shadow-white/25"
                      : "bg-gray-800/30 backdrop-blur-sm text-gray-300 border-gray-700 hover:bg-gray-700/50 hover:border-gray-500"
                  }`}
                >
                  <span className="relative z-10 font-semibold">{category}</span>
                  
                  <motion.span 
                    className="absolute -top-2 -right-2 bg-gradient-to-r from-gray-600 to-gray-800 text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg"
                    whileHover={{ scale: 1.1 }}
                  >
                    {count}
                  </motion.span>
                  
                  {selectedCategory === category && (
                    <motion.div
                      layoutId="activeCategory"
                      className="absolute inset-0 bg-white -z-10"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Button>
              </motion.div>
            ))}
          </motion.div>

          {/* 🎥 Enhanced Video Grid */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedCategory}
              layout 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {displayedProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  layout
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link href={`/project/${project.id}`}>
                    <GlassmorphismCard className="group relative p-6 h-full cursor-pointer overflow-hidden border border-gray-800 hover:border-gray-600 transition-all duration-300 bg-gray-900/20">
                      {/* Hover glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-gray-300/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="relative space-y-4 h-full flex flex-col">
                        <div className="relative overflow-hidden rounded-xl">
                          <Image
  src={
    project.cover_image.startsWith("/")
      ? project.cover_image
      : `https://img.youtube.com/vi/${project.cover_image}/mqdefault.jpg`
  }
  alt={project.video_title}
  width={400}
  height={225}
  className="w-full h-52 object-cover"
/>

                      
                          
                          {/* Enhanced overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                            <motion.div
                              initial={{ scale: 0 }}
                              whileHover={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300 }}
                              className="bg-white/20 backdrop-blur-sm rounded-full p-4"
                            >
                              <Play className="text-white" size={32} />
                            </motion.div>
                          </div>

                          {/* Duration badge */}
                          {project.duration && (
                            <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-medium">
                              {project.duration}
                            </div>
                          )}

                          {/* Category badge */}
                          <div className="absolute top-3 left-3 bg-gray-800/80 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-medium border border-gray-700">
                            {project.category[0]}
                          </div>
                        </div>

                        <div className="flex-1 space-y-3">
                          <h3 className="text-xl font-bold text-white group-hover:text-gray-200 transition-colors line-clamp-2">
                            {project.video_title}
                          </h3>
                          
                          <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed">
                            {project.video_description}
                          </p>

                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <div className="flex items-center space-x-1">
                              <User size={12} />
                              <span>{project.client_name}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock size={12} />
                              <span>
                                {new Date(project.publish_date).toLocaleDateString()}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {project.category.slice(0, 3).map((category) => (
                              <Badge
                                key={category}
                                variant="outline"
                                className="text-xs border-gray-600 text-gray-300 bg-gray-800/30 hover:bg-gray-700/50 transition-colors"
                              >
                                {category}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-gray-700/50">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Image
                                src={project.client_image || "/placeholder.svg"}
                                alt={project.client_name}
                                width={28}
                                height={28}
                                className="rounded-full border-2 border-gray-600"
                              />
                              <span className="text-sm text-gray-400 font-medium">
                                {project.client_name}
                              </span>
                            </div>
                            
                            <Button
                              size="sm"
                              className="group bg-white text-black hover:bg-gray-100 cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                            >
                              <Play size={14} className="mr-1 group-hover:scale-110 transition-transform" />
                              Watch
                            </Button>
                          </div>
                        </div>
                      </div>
                    </GlassmorphismCard>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* ▶ Enhanced Load More */}
          {selectedCategory === "All" && hasMore && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mt-16"
            >
                            <Button 
                onClick={loadMoreProjects} 
                disabled={loading} 
                size="lg" 
                className="group bg-white text-black font-bold px-8 py-4 rounded-full cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:scale-105 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center">
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Loading...
                  </span>
                ) : (
                  <span className="flex items-center">
                    Load More Projects
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
