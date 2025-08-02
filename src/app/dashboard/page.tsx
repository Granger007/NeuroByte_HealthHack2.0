"use client"
import React, { useState } from 'react';
import { Brain, Home, Gamepad2, Heart, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';

const NeuroBytesHomepage = () => {
  const [currentStory, setCurrentStory] = useState(0);

  const successStories = [
    {
      name: "Elon Musk",
      title: "CEO of Tesla and SpaceX",
      image: "https://images.unsplash.com/photo-1564564244660-5d73c057f2d2?w=400&h=300&fit=crop&crop=face",
      story: "CEO of Tesla and SpaceX, Elon Musk has spoken about having Asperger's, a form of autism, and how it shaped his innovative thinking.",
      condition: "Asperger's/Autism"
    },
    {
      name: "Temple Grandin",
      title: "Animal Scientist & Autism Advocate",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop&crop=face",
      story: "World-renowned animal scientist and autism advocate who revolutionized livestock handling through her unique perspective and visual thinking abilities.",
      condition: "Autism"
    },
    {
      name: "Michael Phelps",
      title: "Olympic Swimming Champion",
      image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=300&fit=crop&crop=face",
      story: "The most decorated Olympian of all time with 28 medals. Diagnosed with ADHD as a child, he channeled his energy into swimming excellence.",
      condition: "ADHD"
    },
    {
      name: "Simone Biles",
      title: "Olympic Gymnastics Champion",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=face",
      story: "7-time Olympic medalist who has been open about taking ADHD medication and breaking stigmas around mental health in sports.",
      condition: "ADHD"
    },
    {
      name: "Dan Aykroyd",
      title: "Actor & Comedian",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=face",
      story: "Ghostbusters star and SNL legend who credits his Asperger's syndrome for his intense focus and creative obsessions that fuel his comedy.",
      condition: "Asperger's/Autism"
    },
    {
      name: "Justin Timberlake",
      title: "Singer & Actor",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=300&fit=crop&crop=face",
      story: "Multi-Grammy winner who has spoken openly about having ADHD and OCD, showing how neurodivergence can coexist with incredible success.",
      condition: "ADHD & OCD"
    },
    {
      name: "Greta Thunberg",
      title: "Climate Activist",
      image: "https://images.unsplash.com/photo-1494790108755-2616c84ca2c1?w=400&h=300&fit=crop&crop=face",
      story: "Young climate activist who calls her Asperger's her 'superpower,' enabling her laser focus on environmental issues and authentic communication.",
      condition: "Asperger's/Autism"
    }
  ];

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % successStories.length);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + successStories.length) % successStories.length);
  };

  const goToStory = (index: number) => {
    setCurrentStory(index);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <nav className="bg-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2 text-white">
              <Home className="w-5 h-5" />
              <span>Home</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors cursor-pointer">
              <Gamepad2 className="w-5 h-5" />
              <span>Games</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors cursor-pointer">
              <Heart className="w-5 h-5" />
              <span>Mindfulness</span>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors cursor-pointer">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Brain className="w-12 h-12 text-blue-400 mr-3" />
            <h1 className="text-4xl font-bold text-white">Welcome to NeuroByte</h1>
          </div>
        </div>

        {/* Success Stories Card */}
        <div className="bg-gray-700 rounded-xl p-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Success Stories</h2>
          
          {/* Story Display */}
          <div className="text-center mb-8">
            <div className="mb-6">
              <img
                src={successStories[currentStory].image}
                alt={successStories[currentStory].name}
                className="w-64 h-48 object-cover rounded-lg mx-auto shadow-lg"
              />
            </div>
            
            <div className="max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-blue-400 mb-2">
                {successStories[currentStory].name}
              </h3>
              <p className="text-lg text-gray-300 mb-4">
                {successStories[currentStory].title}
              </p>
              <p className="text-gray-200 leading-relaxed">
                {successStories[currentStory].story}
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center space-x-4 mb-6">
            <button
              onClick={prevStory}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextStory}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2">
            {successStories.map((_, index) => (
              <button
                key={index}
                onClick={() => goToStory(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentStory ? 'bg-blue-500' : 'bg-gray-500 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stigma & Misconceptions Section */}
        <div className="mt-16 space-y-8">
          {/* ADHD Stigma Card */}
          <div className="bg-gray-700 rounded-xl p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-8">Common Stigma & Misconceptions About ADHD</h2>
            
            <div className="space-y-6">
              {/* Myth 1 */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-xl">❌</span>
                  <h3 className="text-red-400 font-semibold text-lg">Myth: Only Children Have ADHD</h3>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-xl mt-1">✅</span>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span> ADHD often persists into adulthood, affecting work, relationships, and daily life.
                  </p>
                </div>
              </div>

              {/* Myth 2 */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">✕</span>
                  </div>
                  <h3 className="text-red-400 font-semibold text-lg">Myth: People with ADHD Are Lazy or Unintelligent</h3>
                </div>
                {/* <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span> ADHD affects executive function, not intelligence. Many individuals with ADHD are highly intelligent but may struggle with organization, deadlines, and focus.
                  </p>
                </div> */}
                 <div className="flex items-start space-x-3">
                  <span className="text-xl mt-1">✅</span>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span> ADHD affects executive function, not intelligence. Many individuals with ADHD are highly intelligent but may struggle with organization, deadlines, and focus.
                  </p>
                </div>
              </div>

              {/* Myth 3 */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">✕</span>
                  </div>
                  <h3 className="text-red-400 font-semibold text-lg">Myth: People with ADHD Just Need to Try Harder</h3>
                </div>
                {/* <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span> ADHD is a neurological condition, not about willpower. Telling someone to 'just focus' is like telling a nearsighted person to 'just see better' without glasses.
                  </p>
                </div> */}
                <div className="flex items-start space-x-3">
                  <span className="text-xl mt-1">✅</span>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span> ADHD is a neurological condition, not about willpower. Telling someone to 'just focus' is like telling a nearsighted person to 'just see better' without glasses.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Autism Stigma Card */}
          <div className="bg-gray-700 rounded-xl p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-8">Common Stigma & Misconceptions About Autism</h2>
            
            <div className="space-y-6">
              {/* Myth 1 */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">✕</span>
                  </div>
                  <h3 className="text-red-400 font-semibold text-lg">Myth: Autism Is Just a Lack of Social Skills</h3>
                </div>
                {/* <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span> Autism is a complex neurodevelopmental condition that affects various aspects of life, including communication, sensory processing, and behavior. Social challenges are just one part of the spectrum.
                  </p>
                </div> */}
                <div className="flex items-start space-x-3">
                  <span className="text-xl mt-1">✅</span>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span>Autism is a complex neurodevelopmental condition that affects various aspects of life, including communication, sensory processing, and behavior. Social challenges are just one part of the spectrum.
                
                  </p>
                </div>
              </div>

              {/* Myth 2 */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">✕</span>
                  </div>
                  <h3 className="text-red-400 font-semibold text-lg">Myth: People with Autism Can't Lead Successful Lives</h3>
                </div>
                {/* <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span> Many people with autism are capable of living independent, fulfilling lives, excelling in education, careers, and personal interests. Early intervention and support can help maximize their potential.
                  </p>
                </div> */}
                <div className="flex items-start space-x-3">
                  <span className="text-xl mt-1">✅</span>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span>Many people with autism are capable of living independent, fulfilling lives, excelling in education, careers, and personal interests. Early intervention and support can help maximize their potential.              
                  </p>
                </div>
              </div>

              {/* Myth 3 */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">✕</span>
                  </div>
                  <h3 className="text-red-400 font-semibold text-lg">Myth: People with Autism Don't Have Emotions</h3>
                </div>
                {/* <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span> People with autism experience a wide range of emotions but may express them differently. Social communication differences can make it harder for them to express or recognize their emotions.
                  </p>
                </div> */}
                <div className="flex items-start space-x-3">
                  <span className="text-xl mt-1">✅</span>
                  <p className="text-green-400 text-base">
                    <span className="font-semibold">Fact:</span>People with autism experience a wide range of emotions but may express them differently. Social communication differences can make it harder for them to express or recognize their emotions.              
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-lg">
            Discover how neurodivergence can be a superpower through interactive games and mindfulness exercises.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NeuroBytesHomepage;