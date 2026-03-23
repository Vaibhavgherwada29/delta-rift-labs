import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import NewsItem from '../components/NewsItem';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  sentence: () => faker.lorem?.sentence?.() || "Lorem ipsum dolor sit amet.",
  paragraphs: (count = 3) => faker.lorem?.paragraphs?.(count) || "Lorem ipsum dolor sit amet.".repeat(count),
  recentDate: () => faker.date?.recent?.({ days: 30 })?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.({ years: 1 })?.toISOString?.() || new Date().toISOString(),
  words: (count = 5) => faker.lorem?.words?.(count) || "sample text",
  int: (options = { min: 1, max: 1000 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 1000),
};

const generateNews = (count = 12) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.sentence(),
    body: fake.paragraphs(15),
    createdAt: fake.pastDate(),
  }));
};

export default function News() {
  const [news] = useState(() => generateNews(12));
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Outfit']">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 md:mb-20"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent mb-4">
            Latest News
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Stay updated with the latest announcements and insights from our team
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid gap-6 md:gap-8"
        >
          {news.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <NewsItem
                title={article.title}
                body={article.body}
                createdAt={article.createdAt}
              />
            </motion.div>
          ))}
        </motion.div>

        {news.length === 0 && (
          <div className="text-center py-12">
            <Icons.Newspaper className="w-16 h-16 mx-auto mb-4 text-gray-600" />
            <p className="text-gray-400">No news articles available</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}