import React from 'react';
import {  Database, BarChart3, TrendingUp, Filter, Eye, ArrowUpRight, ChartCandlestickIcon } from 'lucide-react';
import { InteractiveDots } from '../components/InteractiveDots'
import { SocialLinks } from '@/components/SocialLinks';

export default function Home() {
  return (
    <div className="min-h-screen  ">
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="hidden md:block fixed top-0 left-0 right-0 bg-white/70 backdrop-blur-sm z-50 border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-gray-900">Daniela Becerril</div>
            <div className="hidden md:flex space-x-8">

              <a 
                href="#expertise"
                className="text-gray-600 hover:text-purple-400 transition-colors"
              >
                Expertise
              </a>
              <a 
                href="#projects"
                className="text-gray-600 hover:text-purple-400 transition-colors"
              >
                Projects
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
        <section id="hero" className="relative  relative overflow-hidden">
        <InteractiveDots />
          <div className="min-h-[100svh] flex flex-col justify-center  relative overflow-hidden max-w-6xl mx-auto px-6">
          <div className="text-left  max-w-4xl mx-auto relative z-10">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                Daniela Becerril
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Data Analyst
              </p>

              <div className="text-lg text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed space-y-4">
                <p>Hi! I'm Daniela, a data analyst with experience turning data into insights through cleaning, analysis, and visualization. I mainly work with <strong>Google Sheets</strong>, <strong>SQL</strong> and <strong>Python</strong>.</p>
                <p>I'm passionate about growing my career in data analysis and excited to contribute to teams that create meaningful, data driven decisions.</p>
                <p>Feel free to explore my website and get in touch, thanks for visiting! :)</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 mb-12">
              <a
                href="#expertise"
                className="hidden  md:inline-block bg-gradient-to-r from-blue-500 to-teal-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Explore My Work
              </a>

              <SocialLinks />
            </div>
         
          </div>
        </div>
      </section>

      {/* Services Section */}
        <section id="expertise" className="py-20 scroll-mt-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-2xl  font-bold text-gray-900 mb-2 ">
              Expertise
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Data solutions to help your business unlock the power of information
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group  p-8 rounded-2xl  border border-gray-200">
              <div className="w-16 h-16 bg-purple-400 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Filter className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Data Cleaning</h3>
              <p className="text-gray-600 leading-relaxed">
                Transform messy, inconsistent data into clean, reliable datasets ready for analysis. 
                Using <strong>Google Sheets</strong> and <strong>SQL</strong>, I handle missing values, outliers, duplicates, and data standardization to ensure 
                accuracy in your insights.
              </p>
            </div>
            

   
            <div className="group  p-8 rounded-2xl  border border-gray-200">
                <div className="w-16 h-16 bg-[#40e0d0] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Data Analysis</h3>
              <p className="text-gray-600 leading-relaxed">
                Uncover hidden patterns and trends in your data using advanced statistical methods 
                and hypothesis testing with <strong>SQL</strong>, <strong>Python</strong> and <strong>Posthog</strong> to drive strategic business decisions.
              </p>
            </div>

            <div className="group  p-8 rounded-2xl  border border-gray-200">
                <div className="w-16 h-16 bg-[#77208b] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Data Visualization</h3>
              <p className="text-gray-600 leading-relaxed">
                Create compelling, interactive dashboards and visualizations that make complex 
                data accessible and actionable for stakeholders at all levels of your organization
                using <strong>Tableau</strong>, <strong>Google Sheets</strong>, and <strong>Python</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
        <section id="projects" className="py-20 scroll-mt-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-2xl  font-bold text-gray-900 mb-2">
              Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Projects I've worked on
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className=" rounded-2xl overflow-hidden border ">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-48 flex items-center justify-center">
                <BarChart3 className="w-20 h-20 text-white" />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">AB Testing Platform Analysis</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  I compared conversion rates between two groups to determine if a new version of a landing page performs significantly better than the older page.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Python</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">SQL</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Tableau</span>
                  <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">Statistics</span>
                </div>
                  <a href="https://github.com/danielabece/A-B-testing" className="inline-flex items-center text-purple-600 hover:text-purple-800 font-semibold transition-colors group">
                  View Project
                  <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5  transition-transform" />
                </a>
              </div>
            </div>
            
            <div className=" rounded-2xl overflow-hidden border ">
                <div className="bg-gradient-to-r from-sky-500 to-indigo-500  h-48 flex items-center justify-center">
                <Database className="w-20 h-20 text-white" />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">SQL Job Market Analysis</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  I compared conversion rates between two groups to determine if a new version of a landing page performs significantly better than the older page.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">SQL</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">PostgreSQL</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Power BI</span>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Web Scraping</span>
                </div>
                  <a href="https://github.com/danielabece/SQL_Project_Data_Job_Analysis" className="inline-flex items-center text-purple-500 hover:text-purple-800 font-semibold transition-colors group">
                  View Project
                    <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5  transition-transform" />
                </a>
              </div>
            </div>

              <div className=" rounded-2xl overflow-hidden border ">
                <div className="bg-gradient-to-r  from-violet-500 to-fuchsia-500 h-48 flex items-center justify-center">
                  <ChartCandlestickIcon className="w-20 h-20 text-white" />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Data Cleaning With Python</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    I cleaned a dataset by removing outliers, duplicates, and null values, and by handling missing data in Python to ensure accurate and reliable analysis.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">Python</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Numpy</span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Pandas</span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Seaboarn</span>
                    <span className="px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">Matplotlib</span>
                  </div>
                  <a href="https://github.com/danielabece/Cleaning-Missing-Values-and-Outliers-w-Python" className="inline-flex items-center text-purple-500 hover:text-purple-800 font-semibold transition-colors group">
                    View Project
                    <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5  transition-transform" />
                  </a>
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className=" py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-center space-x-8 mb-12">
              <SocialLinks />
          </div>
          
          <div className="text-center">
            <p className="text-gray-400">
              © 2025 Daniela Becerril. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  </div>
  );
}