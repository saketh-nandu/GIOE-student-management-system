import { useState, useEffect } from 'react';
import { Calendar, FileText, TrendingDown, TrendingUp, AlertTriangle, CheckCircle, Download, FileDown } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

interface AcademicYearReportProps {
  adminBranches: string[];
}

export default function AcademicYearReport({ adminBranches }: AcademicYearReportProps) {
  const [reportType, setReportType] = useState<'academic' | 'action'>('academic');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [selectedAcademicYear, setSelectedAcademicYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState<any>(null);
  const [generatingActions, setGeneratingActions] = useState(false);

  // Gemini API configuration
  const GEMINI_API_KEY = 'AIzaSyC9uE8b4uXTjhWwbQw53bZe4Emf9b7eJOc';
  const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`;

  // Generate academic years
  const generateAcademicYears = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let year = 2021; year <= currentYear; year++) {
      years.push(`${year}-${(year + 1).toString().slice(-2)}`);
    }
    return years.reverse();
  };

  const ACADEMIC_YEARS = generateAcademicYears();

  // Format AI response to ensure proper paragraph structure and formal presentation
  const formatAIResponse = (aiText: string) => {
    if (!aiText) return 'No recommendations available.';
    
    // Clean up the text
    let formatted = aiText.trim();
    
    // Ensure proper line breaks between sections
    formatted = formatted
      .replace(/(\d+\.\s*[A-Z][^:]*:)/g, '\n\n$1') // Add breaks before numbered sections
      .replace(/(PERFORMANCE ASSESSMENT:|RECOMMENDED ACTIONS:|IMPLEMENTATION STRATEGY:)/gi, '\n\n$1') // Add breaks before main headings
      .replace(/([.!?])\s*([A-Z][a-z])/g, '$1 $2') // Ensure proper spacing between sentences
      .replace(/\n{3,}/g, '\n\n') // Remove excessive line breaks
      .replace(/^\n+/, '') // Remove leading line breaks
      .trim();
    
    // If the response doesn't have proper structure, add basic formatting
    if (!formatted.includes('PERFORMANCE ASSESSMENT') && !formatted.includes('RECOMMENDED ACTIONS')) {
      // Split into sentences and group them into paragraphs
      const sentences = formatted.split(/[.!?]+/).filter(s => s.trim().length > 0);
      
      if (sentences.length > 0) {
        const paragraphs = [];
        let currentParagraph = [];
        
        sentences.forEach((sentence, index) => {
          currentParagraph.push(sentence.trim() + '.');
          
          // Create new paragraph every 2-3 sentences or at bullet points
          if (currentParagraph.length >= 2 || sentence.includes('•') || index === sentences.length - 1) {
            paragraphs.push(currentParagraph.join(' '));
            currentParagraph = [];
          }
        });
        
        formatted = paragraphs.join('\n\n');
      }
    }
    
    // Ensure bullet points are properly formatted
    formatted = formatted.replace(/[•·*-]\s*/g, '• ');
    
    return formatted;
  };

  // Generate formal fallback recommendations based on performance data
  const generateFallbackRecommendations = (subjectData: any) => {
    const avg = subjectData.overallAverage;
    const subjectName = subjectData.subject || 'Subject';
    const responses = subjectData.responses || 0;
    
    // Count questions needing improvement (< 4.0)
    let poorQuestionsCount = 0;
    let excellentQuestionsCount = 0;
    
    for (let q = 1; q <= 11; q++) {
      const qKey = `q${q}`;
      if (subjectData.questionAverages && subjectData.questionAverages[qKey]) {
        if (subjectData.questionAverages[qKey] < 4.0) {
          poorQuestionsCount++;
        } else if (subjectData.questionAverages[qKey] >= 4.5) {
          excellentQuestionsCount++;
        }
      }
    }
    
    let performanceAssessment = '';
    let recommendationLevel = '';
    let recommendations = [];
    
    // Performance Assessment based on overall average and question distribution
    if (avg < 2.5 || poorQuestionsCount >= 8) {
      performanceAssessment = `The performance analysis for ${subjectName} indicates critical deficiencies requiring immediate intervention. With an overall rating of ${avg.toFixed(2)}/5.0 based on ${responses} student responses and ${poorQuestionsCount} out of 11 evaluation criteria below acceptable standards, this subject demonstrates significant gaps in teaching effectiveness that necessitate comprehensive remedial action.`;
      recommendationLevel = 'CRITICAL INTERVENTION REQUIRED';
      recommendations = [
        'Conduct immediate comprehensive review of teaching methodology and pedagogical approach',
        'Schedule urgent consultation with Head of Department to develop improvement strategy',
        'Implement structured student feedback sessions to identify specific areas of concern',
        'Establish peer mentoring arrangement with high-performing faculty members',
        'Initiate weekly progress monitoring and assessment protocols'
      ];
    } else if (avg < 3.0 || poorQuestionsCount >= 6) {
      performanceAssessment = `The performance evaluation for ${subjectName} reveals substantial areas requiring improvement. The overall rating of ${avg.toFixed(2)}/5.0 from ${responses} student evaluations with ${poorQuestionsCount} evaluation criteria below standards indicates that significant enhancements to teaching methodology and student engagement strategies are necessary to meet acceptable academic standards.`;
      recommendationLevel = 'SUBSTANTIAL IMPROVEMENT REQUIRED';
      recommendations = [
        'Undertake comprehensive review and revision of current teaching methodologies',
        'Update course materials and instructional resources to align with contemporary standards',
        'Implement interactive and student-centered pedagogical approaches',
        'Enhance student-faculty interaction through regular consultation hours',
        'Develop assessment strategies that better support student learning outcomes'
      ];
    } else if (avg < 3.5 || poorQuestionsCount >= 4) {
      performanceAssessment = `The performance analysis for ${subjectName} indicates moderate improvement opportunities. With an overall rating of ${avg.toFixed(2)}/5.0 based on ${responses} student responses and ${poorQuestionsCount} areas requiring attention, the subject demonstrates acceptable performance with clear potential for enhancement through targeted interventions.`;
      recommendationLevel = 'MODERATE IMPROVEMENT RECOMMENDED';
      recommendations = [
        'Review and refine current teaching methodologies to enhance effectiveness',
        'Incorporate contemporary case studies and real-world applications',
        'Implement additional interactive learning sessions and student engagement activities',
        'Seek mentorship from high-performing colleagues in similar subject areas',
        'Develop supplementary learning resources to support diverse learning styles'
      ];
    } else if (avg < 4.0 || poorQuestionsCount >= 2) {
      performanceAssessment = `The performance evaluation for ${subjectName} demonstrates satisfactory teaching effectiveness with specific areas for refinement. The overall rating of ${avg.toFixed(2)}/5.0 from ${responses} student evaluations shows good performance with ${poorQuestionsCount} specific areas that can be enhanced through strategic improvements.`;
      recommendationLevel = 'TARGETED IMPROVEMENT OPPORTUNITIES';
      recommendations = [
        'Focus on specific areas identified for improvement while maintaining current strengths',
        'Integrate advanced practical applications and industry-relevant examples',
        'Explore innovative educational technologies and digital learning tools',
        'Maintain current high standards while implementing continuous improvement practices',
        'Consider developing advanced supplementary materials for enhanced learning'
      ];
    } else {
      performanceAssessment = `The performance analysis for ${subjectName} demonstrates excellent teaching effectiveness with minor refinement opportunities. With an outstanding rating of ${avg.toFixed(2)}/5.0 based on ${responses} student responses and ${excellentQuestionsCount} areas of excellence, this subject exemplifies best practices in pedagogical delivery with ${poorQuestionsCount} areas for fine-tuning.`;
      recommendationLevel = 'EXCELLENCE WITH MINOR ENHANCEMENTS';
      recommendations = [
        'Continue current exemplary teaching practices while addressing specific improvement areas',
        'Share best practices with colleagues through faculty development sessions',
        'Mentor junior faculty members in effective teaching strategies',
        'Explore opportunities for curriculum innovation and enhancement',
        'Document successful teaching strategies for institutional knowledge sharing'
      ];
    }
    
    // Specific area improvements - check ALL questions that need improvement (< 4.0)
    let specificImprovements = '';
    const improvements = [];
    
    for (let q = 1; q <= 11; q++) {
      const qKey = `q${q}`;
      if (subjectData.questionAverages && subjectData.questionAverages[qKey] && subjectData.questionAverages[qKey] < 4.0) {
        const score = subjectData.questionAverages[qKey].toFixed(2);
        
        switch (q) {
          case 1:
            improvements.push(`Syllabus Coverage (${score}/5.0): Ensure comprehensive curriculum completion with appropriate time allocation and pacing`);
            break;
          case 2:
            improvements.push(`Beyond Syllabus Content (${score}/5.0): Integrate current industry trends and advanced topics relevant to the field`);
            break;
          case 3:
            improvements.push(`Technical Content Delivery (${score}/5.0): Update instructional materials with latest developments and enhance clarity of explanations`);
            break;
          case 4:
            improvements.push(`Communication Effectiveness (${score}/5.0): Improve presentation clarity, utilize visual aids, and enhance verbal communication techniques`);
            break;
          case 5:
            improvements.push(`Technology Integration (${score}/5.0): Incorporate modern educational technologies, simulations, and digital learning resources`);
            break;
          case 6:
            improvements.push(`Content Pacing (${score}/5.0): Optimize delivery speed to balance comprehensive coverage with student comprehension`);
            break;
          case 7:
            improvements.push(`Student Motivation (${score}/5.0): Implement engaging pedagogical activities and real-world applications to enhance student interest`);
            break;
          case 8:
            improvements.push(`Practical Demonstrations (${score}/5.0): Increase hands-on learning opportunities and laboratory-based instruction`);
            break;
          case 9:
            improvements.push(`Hands-on Training (${score}/5.0): Provide enhanced practical exercises and skill development opportunities`);
            break;
          case 10:
            improvements.push(`Expectation Clarity (${score}/5.0): Clearly communicate learning objectives, assessment criteria, and course requirements`);
            break;
          case 11:
            improvements.push(`Student Support (${score}/5.0): Increase accessibility for academic support and provide enhanced mentoring opportunities`);
            break;
        }
      }
    }
    
    if (improvements.length > 0) {
      specificImprovements = `\n\nSPECIFIC AREA IMPROVEMENTS:\n${improvements.map(imp => `• ${imp}`).join('\n')}`;
    }
    
    // Format final recommendation
    const formalRecommendation = `PERFORMANCE ASSESSMENT:
${performanceAssessment}

${recommendationLevel}:
${recommendations.map(rec => `• ${rec}`).join('\n')}${specificImprovements}

IMPLEMENTATION STRATEGY:
These recommendations should be implemented systematically over the course of the academic semester. Faculty members are advised to prioritize the most critical areas first, seek guidance from the Head of Department when necessary, and maintain regular monitoring of progress through student feedback and peer evaluation. Continuous assessment and adjustment of teaching strategies will ensure optimal learning outcomes and improved student satisfaction.`;

    return formalRecommendation;
  };

  // Gemini API function to generate intelligent actions
  const generateIntelligentActions = async (subjectData: any) => {
    console.log('🤖 Generating AI actions for subject:', subjectData.subject);
    
    // First, try to generate fallback recommendations
    const fallbackRecommendations = generateFallbackRecommendations(subjectData);
    
    try {
      // Clean subject name for API (remove special characters that might cause issues)
      const cleanSubjectName = subjectData.subject.replace(/[^\w\s-]/g, '').trim();
      
      const questionTexts = [
        'Syllabus coverage as prescribed by University/College/Board',
        'Coverage of relevant topics beyond syllabus',
        'Technical content and course material effectiveness',
        'Communication and presentation skills',
        'Use of technology in teaching',
        'Pace of content coverage',
        'Motivation and inspiration for students',
        'Practical demonstration skills',
        'Hands-on training support',
        'Clarity of student expectations',
        'Willingness to offer help and advice'
      ];

      // Find all questions that need improvement (< 4.0)
      const questionsNeedingImprovement = [];
      const excellentQuestions = [];
      
      for (let q = 1; q <= 11; q++) {
        const qKey = `q${q}`;
        if (subjectData.questionAverages && subjectData.questionAverages[qKey]) {
          const score = subjectData.questionAverages[qKey];
          const qIndex = q - 1;
          if (qIndex >= 0 && qIndex < questionTexts.length) {
            if (score < 4.0) {
              questionsNeedingImprovement.push(`${questionTexts[qIndex]}: ${score.toFixed(2)}/5.0`);
            } else if (score >= 4.5) {
              excellentQuestions.push(`${questionTexts[qIndex]}: ${score.toFixed(2)}/5.0`);
            }
          }
        }
      }
      
      const poorQuestions = questionsNeedingImprovement.join(', ');
      const strongAreas = excellentQuestions.join(', ');

      const prompt = `As an academic quality assurance consultant, conduct a formal performance analysis and provide structured recommendations for the following subject:

SUBJECT PERFORMANCE ANALYSIS:
Subject Name: ${cleanSubjectName}
Overall Performance Rating: ${subjectData.overallAverage.toFixed(2)}/5.0
Total Student Responses: ${subjectData.responses}
Areas Requiring Improvement: ${poorQuestions || 'No specific areas below 4.0 threshold'}
Strong Performance Areas: ${strongAreas || 'No areas above 4.5 threshold'}

INSTRUCTIONS:
Please provide a formal academic improvement plan with the following structure:

1. PERFORMANCE ASSESSMENT:
Write a brief professional assessment paragraph (2-3 sentences) about the current performance level, acknowledging both strengths and areas for improvement.

2. RECOMMENDED ACTIONS:
Provide 4-5 specific, actionable recommendations in bullet point format focusing on the areas that need improvement while maintaining strengths. Each recommendation should be:
- Specific and measurable
- Professionally worded
- Focused on pedagogical improvement
- Implementable within an academic semester
- Targeted at the specific weak areas identified

3. IMPLEMENTATION STRATEGY:
Provide a brief paragraph on how these recommendations should be implemented while preserving existing strengths.

Format your response with clear headings and proper paragraph structure. Use formal academic language appropriate for official faculty development documentation.`;

      // Add timeout to prevent hanging
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
      
      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          }
        }),
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Gemini API Error:', response.status, errorText);
        console.log('🔄 Using fallback recommendations for:', subjectData.subject);
        return fallbackRecommendations;
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0]) {
        console.log('✅ AI response received for:', subjectData.subject);
        const aiResponse = data.candidates[0].content.parts[0].text;
        
        // Format the AI response to ensure proper paragraph structure
        const formattedResponse = formatAIResponse(aiResponse);
        return formattedResponse;
      } else {
        console.log('⚠️ Invalid AI response format, using fallback for:', subjectData.subject);
        return fallbackRecommendations;
      }
      
    } catch (error) {
      console.error('❌ Error generating AI actions for', subjectData.subject, ':', error);
      console.log('🔄 Using fallback recommendations for:', subjectData.subject);
      return fallbackRecommendations;
    }
  };

  // Get semester mapping based on PIN year and academic year
  const getSemesterMapping = (pinYear: string, academicYear: string) => {
    const academicStartYear = parseInt(academicYear.split('-')[0]);
    const studentJoinYear = parseInt(`20${pinYear}`);
    
    // Calculate which academic year the student is in
    // PIN 23xxx joined in 2023, so in academic year 2024-25 they are in 2nd year
    // PIN 24xxx joined in 2024, so in academic year 2024-25 they are in 1st year
    const studentAcademicYear = academicStartYear - studentJoinYear + 1;
    
    if (studentAcademicYear === 1) {
      return [1, 2]; // 1st year: 1st and 2nd semester
    } else if (studentAcademicYear === 2) {
      return [3, 4]; // 2nd year: 3rd and 4th semester
    } else if (studentAcademicYear === 3) {
      return [5]; // 3rd year: 5th semester
    }
    
    return [];
  };

  const fetchAcademicYearReport = async () => {
    if (!selectedBranch || !selectedAcademicYear) return;

    setLoading(true);
    console.log('🔍 Starting Academic Year Report fetch...');
    console.log('Selected Branch:', selectedBranch);
    console.log('Selected Academic Year:', selectedAcademicYear);
    
    /* 
     * Academic Year Logic (Corrected):
     * Academic Year 2024-25: 
     *   - 24xxx PINs (joined 2024) → 1st year → 1st,2nd sem
     *   - 23xxx PINs (joined 2023) → 2nd year → 3rd,4th sem  
     *   - 22xxx PINs (joined 2022) → 3rd year → 5th sem
     * Academic Year 2025-26:
     *   - 25xxx PINs (joined 2025) → 1st year → 1st,2nd sem
     *   - 24xxx PINs (joined 2024) → 2nd year → 3rd,4th sem
     *   - 23xxx PINs (joined 2023) → 3rd year → 5th sem
     */
    
    try {
      // Determine which 3 batches to include based on academic year
      const academicStartYear = parseInt(selectedAcademicYear.split('-')[0]);
      const firstYearBatch = academicStartYear.toString().slice(-2); // Students who joined this year
      const secondYearBatch = (academicStartYear - 1).toString().slice(-2); // Students who joined last year
      const thirdYearBatch = (academicStartYear - 2).toString().slice(-2); // Students who joined 2 years ago
      
      const relevantBatches = [firstYearBatch, secondYearBatch, thirdYearBatch];

      console.log(`Academic Year: ${selectedAcademicYear}`);
      console.log(`Looking for PIN batches: ${firstYearBatch}xxx (1st year: 1st,2nd sem), ${secondYearBatch}xxx (2nd year: 3rd,4th sem), ${thirdYearBatch}xxx (3rd year: 5th sem)`);

      // Get all users from the selected branch (regardless of curriculum code)
      // We'll filter by PIN batch later
      const usersRef = collection(db, 'users');
      const baseBranch = selectedBranch.split('-')[0]; // e.g., "ECE" from "ECE-C21"
      
      console.log(`Looking for all students in ${baseBranch} branches...`);

      // Get all users from branches that start with the base branch name
      const allUsersQuery = query(usersRef);
      const allUsersSnapshot = await getDocs(allUsersQuery);
      
      const allUsers: any[] = [];
      const foundBranches: string[] = [];
      
      allUsersSnapshot.docs.forEach(doc => {
        const userData = doc.data();
        if (userData.branch && userData.branch.startsWith(baseBranch)) {
          allUsers.push(userData);
          if (!foundBranches.includes(userData.branch)) {
            foundBranches.push(userData.branch);
          }
        }
      });

      console.log(`Found ${allUsers.length} total users across branches: ${foundBranches.join(', ')}`);
      
      // Group users by PIN year (24054 -> 24, 23054 -> 23, etc.)
      const usersByYear: { [key: string]: any[] } = {};
      allUsers.forEach(userData => {
        // Match 5-digit PIN format: 24054, 23054, etc.
        const pinMatch = userData.pin.match(/^(\d{2})\d{3}-/);
        if (pinMatch) {
          const pinYear = pinMatch[1]; // Extract first 2 digits (24, 23, 22, etc.)
          if (!usersByYear[pinYear]) {
            usersByYear[pinYear] = [];
          }
          usersByYear[pinYear].push(userData);
        }
      });

      // Get faculty subjects for all found branches
      const facultySubjectsRef = collection(db, 'faculty_subjects');
      const allFacultySubjects: any[] = [];
      
      for (const branch of foundBranches) {
        const facultyQuery = query(facultySubjectsRef, where('branch', '==', branch));
        const facultySnapshot = await getDocs(facultyQuery);
        facultySnapshot.docs.forEach(doc => {
          allFacultySubjects.push(doc.data());
        });
      }
      
      const facultyMap: any = {};
      const subjectsBySemester: { [key: string]: any[] } = {};
      
      allFacultySubjects.forEach(data => {
        facultyMap[data.subcode] = {
          subject: data.subject,
          faculty: data.faculty,
          semester: data.semester
        };
        
        if (!subjectsBySemester[data.semester]) {
          subjectsBySemester[data.semester] = [];
        }
        subjectsBySemester[data.semester].push(data);
      });

      // Fetch all feedback for found branches
      const feedbackRef = collection(db, 'feedback');
      const allFeedback: any[] = [];
      
      for (const branch of foundBranches) {
        const feedbackQuery = query(feedbackRef, where('branch', '==', branch));
        const feedbackSnapshot = await getDocs(feedbackQuery);
        feedbackSnapshot.docs.forEach(doc => {
          allFeedback.push(doc.data());
        });
      }

      console.log(`Found ${allFeedback.length} total feedback records across all branches`);
      
      // Log feedback distribution by semester
      const feedbackBySemester: { [key: string]: number } = {};
      allFeedback.forEach(f => {
        if (f && f.semester) {
          feedbackBySemester[f.semester] = (feedbackBySemester[f.semester] || 0) + 1;
        }
      });
      console.log('📊 Feedback distribution by semester:', feedbackBySemester);

      console.log('📊 Available PIN batches in database:', Object.keys(usersByYear).map(year => `${year}xxx`));
      console.log('📊 Students by PIN batch:', Object.keys(usersByYear).map(year => `${year}xxx: ${usersByYear[year].length} students`));

      // Filter users to only include relevant batches
      const filteredUsersByYear: { [key: string]: any[] } = {};
      relevantBatches.forEach(batch => {
        if (usersByYear[batch]) {
          filteredUsersByYear[batch] = usersByYear[batch];
          console.log(`✅ Found PIN batch ${batch}xxx with ${usersByYear[batch].length} students`);
        } else {
          console.log(`⚠️ PIN batch ${batch}xxx not found in database`);
        }
      });

      console.log('📊 Filtered students for academic year:', Object.keys(filteredUsersByYear).map(year => `${year}xxx: ${filteredUsersByYear[year].length} students`));

      // Process data by PIN year and semesters
      const processedData: any = {};

      console.log('📊 Starting data processing...');

      // Sort by academic level: 1st year → 2nd year → 3rd year (descending batch years)
      Object.keys(filteredUsersByYear).sort((a, b) => parseInt(b) - parseInt(a)).forEach(pinYear => {
        console.log(`🔄 Processing batch ${pinYear}...`);
        const relevantSemesters = getSemesterMapping(pinYear, selectedAcademicYear);
        
        if (relevantSemesters.length === 0) return;

        const users = filteredUsersByYear[pinYear];
        const userPins = users.map(u => u.pin);
        console.log(`📋 Looking for feedback from PINs in batch ${pinYear}:`, userPins.slice(0, 3), `... (${userPins.length} total)`);

        // Determine level based on position in relevant batches
        let level = 'Unknown';
        let semesterDescription = '';
        if (pinYear === relevantBatches[0]) {
          level = '1st Year';
          semesterDescription = '1st & 2nd Semester';
        } else if (pinYear === relevantBatches[1]) {
          level = '2nd Year';
          semesterDescription = '3rd & 4th Semester';
        } else if (pinYear === relevantBatches[2]) {
          level = '3rd Year';
          semesterDescription = '5th Semester';
        }

        processedData[pinYear] = {
          year: `20${pinYear}`,
          level: level,
          semesterDescription: semesterDescription,
          semesters: relevantSemesters,
          semesterData: {}
        };

        console.log(`✅ Initialized data for PIN batch ${pinYear}xxx: ${level} (${semesterDescription})`);
        console.log(`🔄 Processing semesters for batch ${pinYear}:`, relevantSemesters);

        relevantSemesters.forEach(semester => {
          console.log(`🔍 Looking for semester ${semester} feedback for batch ${pinYear}...`);
          
          const semesterFeedback = allFeedback.filter(f => 
            f && f.pin && f.semester && userPins.includes(f.pin) && f.semester === semester.toString()
          );

          console.log(`📝 Semester ${semester} for batch ${pinYear}: ${semesterFeedback.length} feedback records`);
          
          // Debug: Show sample feedback if available
          if (semesterFeedback.length > 0) {
            const sampleFeedback = semesterFeedback[0];
            console.log(`📋 Sample feedback for semester ${semester}:`, {
              pin: sampleFeedback.pin,
              semester: sampleFeedback.semester,
              ratingsCount: sampleFeedback.ratings?.length || 0
            });
          }
          
          if (semesterFeedback.length === 0) {
            console.log(`⚠️ No feedback found for semester ${semester}, batch ${pinYear} - skipping this semester`);
            return; // Skip this semester but continue with others
          }

          const subjectAnalysis: any = {};

          // Group feedback by subject
          semesterFeedback.forEach(feedback => {
            if (feedback && feedback.ratings && Array.isArray(feedback.ratings)) {
              const ratingsBySubcode: any = {};
              
              feedback.ratings.forEach((rating: any) => {
                if (rating && rating.subcode && rating.questionId && rating.rating) {
                  const subcode = rating.subcode;
                  if (!ratingsBySubcode[subcode]) {
                    ratingsBySubcode[subcode] = {};
                  }
                  ratingsBySubcode[subcode][rating.questionId] = rating.rating;
                }
              });

              Object.keys(ratingsBySubcode).forEach(subcode => {
                if (!subjectAnalysis[subcode]) {
                  const facultyInfo = facultyMap[subcode] || { subject: 'Unknown' };
                  subjectAnalysis[subcode] = {
                    subject: facultyInfo.subject,
                    subcode: subcode,
                    responses: 0,
                    questionTotals: {},
                    questionCounts: {}
                  };

                  // Initialize question totals
                  for (let q = 1; q <= 11; q++) {
                    subjectAnalysis[subcode].questionTotals[`q${q}`] = 0;
                    subjectAnalysis[subcode].questionCounts[`q${q}`] = 0;
                  }
                }

                const subject = subjectAnalysis[subcode];
                const ratings = ratingsBySubcode[subcode];

                subject.responses++;
                
                for (let q = 1; q <= 11; q++) {
                  const qKey = `q${q}`;
                  if (ratings[qKey]) {
                    subject.questionTotals[qKey] += ratings[qKey];
                    subject.questionCounts[qKey]++;
                  }
                }
              });
            }
          });

          // Calculate averages and performance metrics
          Object.keys(subjectAnalysis).forEach(subcode => {
            try {
              const subject = subjectAnalysis[subcode];
              if (!subject) {
                console.warn(`⚠️ No subject data for ${subcode}`);
                return;
              }

              subject.questionAverages = {};
              subject.overallAverage = 0;
              subject.poorQuestions = [];
              subject.excellentQuestions = [];

              let totalSum = 0;
              let totalQuestions = 0;

              for (let q = 1; q <= 11; q++) {
                const qKey = `q${q}`;
                if (subject.questionCounts && subject.questionCounts[qKey] > 0) {
                  const avg = subject.questionTotals[qKey] / subject.questionCounts[qKey];
                  subject.questionAverages[qKey] = avg;
                  totalSum += avg;
                  totalQuestions++;

                  // Categorize questions by performance
                  if (avg < 3.5) {
                    subject.poorQuestions.push({ question: qKey, average: avg });
                  } else if (avg >= 4.5) {
                    subject.excellentQuestions.push({ question: qKey, average: avg });
                  }
                }
              }

              subject.overallAverage = totalQuestions > 0 ? totalSum / totalQuestions : 0;
              subject.performanceLevel = subject.overallAverage >= 4.5 ? 'Excellent' :
                                      subject.overallAverage >= 4.0 ? 'Good' :
                                      subject.overallAverage >= 3.5 ? 'Average' :
                                      subject.overallAverage >= 3.0 ? 'Below Average' : 'Poor';
              
              console.log(`📊 Processed subject ${subcode}: ${subject.overallAverage.toFixed(2)} avg, ${subject.responses} responses`);
            } catch (error) {
              console.error(`❌ Error processing subject ${subcode}:`, error);
            }
          });

          const subjects = Object.values(subjectAnalysis).filter(sub => sub && typeof sub.overallAverage === 'number');
          const avgPerformance = subjects.length > 0 
            ? subjects.reduce((sum: number, sub: any) => sum + (sub.overallAverage || 0), 0) / subjects.length 
            : 0;

          if (subjects.length > 0) {
            processedData[pinYear].semesterData[semester] = {
              subjects: subjects,
              totalSubjects: subjects.length,
              averagePerformance: avgPerformance
            };
            console.log(`✅ Semester ${semester} processed: ${subjects.length} subjects, avg performance: ${avgPerformance.toFixed(2)}`);
          } else {
            console.log(`⚠️ Semester ${semester} has no valid subjects - not adding to report`);
          }
        });
      });

      // Filter out empty data
      const filteredProcessedData: any = {};
      Object.keys(processedData).forEach(pinYear => {
        const yearData = processedData[pinYear];
        if (yearData && yearData.semesterData && Object.keys(yearData.semesterData).length > 0) {
          // Check if any semester has actual subjects
          const hasSubjects = Object.values(yearData.semesterData).some((sem: any) => 
            sem && sem.subjects && sem.subjects.length > 0
          );
          
          if (hasSubjects) {
            filteredProcessedData[pinYear] = yearData;
          }
        }
      });

      console.log('✅ Final processed data:', filteredProcessedData);
      console.log('📊 Data summary:', Object.keys(filteredProcessedData).map(year => {
        const yearData = filteredProcessedData[year];
        const semesters = Object.keys(yearData.semesterData);
        return `${year}xxx (${yearData.level}): ${semesters.length} semesters [${semesters.join(', ')}]`;
      }));
      
      setReportData(filteredProcessedData);
    } catch (err) {
      console.error('❌ Error fetching academic year report:', err);
      setReportData(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (selectedBranch && selectedAcademicYear) {
      fetchAcademicYearReport();
    } else {
      setReportData(null);
    }
  }, [selectedBranch, selectedAcademicYear]);

  const getActionRecommendations = (subject: any) => {
    const actions = [];
    
    // Critical intervention for very poor performance
    if (subject.overallAverage < 3.0) {
      actions.push({
        type: 'critical',
        action: 'URGENT: Complete subject review and faculty intervention required',
        icon: AlertTriangle,
        color: 'text-red-600'
      });
    } else if (subject.overallAverage < 3.5) {
      actions.push({
        type: 'warning',
        action: 'Subject needs improvement - Monitor closely',
        icon: AlertTriangle,
        color: 'text-orange-600'
      });
    }

    // Specific actions based on poor-performing questions
    const questionActions: { [key: string]: string } = {
      'q1': 'Complete syllabus coverage - Review curriculum planning',
      'q2': 'Add relevant beyond-syllabus topics - Industry connections needed',
      'q3': 'Enhance technical content delivery - Update course materials',
      'q4': 'Improve communication skills - Faculty training recommended',
      'q5': 'Integrate more technology in teaching - Digital tools training',
      'q6': 'Adjust content pace - Better time management needed',
      'q7': 'Increase student motivation - Interactive teaching methods',
      'q8': 'More practical demonstrations - Lab equipment/setup review',
      'q9': 'Increase hands-on training - Practical sessions needed',
      'q10': 'Clarify student expectations - Better course guidelines',
      'q11': 'Improve student support - Office hours/mentoring needed'
    };

    subject.poorQuestions.forEach((pq: any) => {
      actions.push({
        type: 'improvement',
        action: `${questionActions[pq.question]} (Score: ${pq.average.toFixed(2)})`,
        icon: TrendingUp,
        color: 'text-orange-600'
      });
    });

    // Recognize strengths
    if (subject.excellentQuestions.length > 0) {
      actions.push({
        type: 'strength',
        action: `Maintain excellence in ${subject.excellentQuestions.length} areas - Share best practices`,
        icon: CheckCircle,
        color: 'text-green-600'
      });
    }

    return actions;
  };

  const downloadPDFReport = async () => {
    if (!reportData || Object.keys(reportData).length === 0) {
      console.warn('⚠️ No report data available for download');
      return;
    }

    console.log('📄 Starting PDF report download...');
    setGeneratingActions(true);

    try {
      // Generate AI actions for action report
      let aiActionsData: any = {};
      if (reportType === 'action') {
        for (const pinYear of Object.keys(reportData).sort((a, b) => parseInt(b) - parseInt(a))) {
          const yearData = reportData[pinYear];
          aiActionsData[pinYear] = {};
          
          for (const semester of yearData.semesters) {
            const semesterData = yearData.semesterData[semester];
            if (semesterData) {
              aiActionsData[pinYear][semester] = {};
              
              for (const subject of semesterData.subjects) {
                // Generate actions ONLY for subjects that need improvement
                // Subjects with overall average below 4.0 need improvement
                let needsImprovement = false;
                
                // Include subjects with overall average < 4.0 (below good performance)
                if (subject.overallAverage < 4.0) {
                  needsImprovement = true;
                }
                
                if (needsImprovement) {
                  // Generate improvement actions
                  const actions = await generateIntelligentActions(subject);
                  aiActionsData[pinYear][semester][subject.subcode] = {
                    type: 'improvement',
                    message: actions
                  };
                }
                // Skip subjects that don't need improvement - they won't appear in Action Report
              }
            }
          }
        }
      }

      const htmlContent = reportType === 'action' ? generateActionReportHTML(aiActionsData) : generateAcademicReportHTML();

      console.log('📄 HTML content generated, opening print window...');

      // Create a new window and print
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(htmlContent);
        printWindow.document.close();
        printWindow.onload = () => {
          console.log('✅ Print window loaded successfully');
          printWindow.print();
        };
      } else {
        console.error('❌ Failed to open print window - popup blocked?');
        alert('Unable to open print window. Please check if popups are blocked.');
      }
    } catch (error) {
      console.error('❌ Error generating PDF report:', error);
      alert('Error generating PDF report. Please check console for details.');
    } finally {
      setGeneratingActions(false);
    }
  };

  const downloadWordReport = async () => {
    if (!reportData || Object.keys(reportData).length === 0) {
      console.warn('⚠️ No report data available for download');
      return;
    }

    console.log('📄 Starting Word document download...');
    setGeneratingActions(true);

    try {
      // Generate AI actions for action report
      let aiActionsData: any = {};
      if (reportType === 'action') {
        for (const pinYear of Object.keys(reportData).sort((a, b) => parseInt(b) - parseInt(a))) {
          const yearData = reportData[pinYear];
          aiActionsData[pinYear] = {};
          
          for (const semester of yearData.semesters) {
            const semesterData = yearData.semesterData[semester];
            if (semesterData) {
              aiActionsData[pinYear][semester] = {};
              
              for (const subject of semesterData.subjects) {
                // Generate actions ONLY for subjects that need improvement
                // Subjects with overall average below 4.0 need improvement
                let needsImprovement = false;
                
                // Include subjects with overall average < 4.0 (below good performance)
                if (subject.overallAverage < 4.0) {
                  needsImprovement = true;
                }
                
                if (needsImprovement) {
                  // Generate improvement actions
                  const actions = await generateIntelligentActions(subject);
                  aiActionsData[pinYear][semester][subject.subcode] = {
                    type: 'improvement',
                    message: actions
                  };
                }
                // Skip subjects that don't need improvement - they won't appear in Action Report
              }
            }
          }
        }
      }

      const wordContent = reportType === 'action' ? generateActionReportWord(aiActionsData) : generateAcademicReportWord();
      
      // Create and download as HTML document that Word can open as native text
      const blob = new Blob([wordContent], { 
        type: 'application/msword' 
      });
      
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${reportType === 'action' ? 'Faculty_Action_Plan' : 'Academic_Performance_Report'}_${selectedBranch}_${selectedAcademicYear}.doc`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      console.log('✅ Word document downloaded successfully');
    } catch (error) {
      console.error('❌ Error generating Word document:', error);
      alert('Error generating Word document. Please check console for details.');
    } finally {
      setGeneratingActions(false);
    }
  };

  const generateAcademicReportWord = () => {
    // Generate clean HTML format that Word can properly import as native text
    let htmlContent = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Academic Performance Report - ${selectedAcademicYear}</title>
    <style>
        body { 
            font-family: 'Times New Roman', serif; 
            font-size: 12pt; 
            line-height: 1.6; 
            margin: 1in; 
            color: #000;
        }
        .header { 
            text-align: center; 
            margin-bottom: 30px; 
            border-bottom: 2px solid #000; 
            padding-bottom: 20px; 
        }
        .college-name { 
            font-size: 18pt; 
            font-weight: bold; 
            text-transform: uppercase; 
            margin-bottom: 10px; 
        }
        .college-address { 
            font-size: 12pt; 
            margin-bottom: 10px; 
        }
        .document-title { 
            font-size: 16pt; 
            font-weight: bold; 
            text-decoration: underline; 
            margin: 20px 0 10px; 
        }
        .document-info { 
            font-size: 12pt; 
            margin-bottom: 20px; 
        }
        .year-section { 
            margin-bottom: 30px; 
        }
        .year-title { 
            font-size: 14pt; 
            font-weight: bold; 
            margin: 25px 0 15px; 
            text-decoration: underline;
        }
        .semester-title { 
            font-size: 13pt; 
            font-weight: bold; 
            margin: 30px 0 15px; 
            text-align: center; 
            page-break-before: always; 
            text-decoration: underline;
        }
        .subject-section { 
            margin-bottom: 20px; 
        }
        .subject-title { 
            font-size: 12pt; 
            font-weight: bold; 
            margin-bottom: 8px; 
        }
        .subject-info { 
            font-size: 11pt; 
            margin-bottom: 5px; 
        }
        .questions-section { 
            page-break-before: always; 
            margin-top: 30px; 
        }
        .questions-title { 
            font-size: 16pt; 
            font-weight: bold; 
            text-align: center; 
            text-decoration: underline; 
            margin-bottom: 20px; 
        }
        .question-item { 
            margin-bottom: 8px; 
            font-size: 11pt; 
        }
        .footer { 
            margin-top: 30px; 
            text-align: center; 
            font-size: 10pt; 
            border-top: 1px solid #000; 
            padding-top: 15px; 
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
            font-size: 8pt;
            table-layout: fixed;
        }
        th, td {
            border: 1px solid #000;
            padding: 4px;
            text-align: center;
            word-wrap: break-word;
        }
        th {
            background-color: #f0f0f0;
            font-weight: bold;
            font-size: 8pt;
        }
        /* Column widths for better fit */
        th:nth-child(1), td:nth-child(1) { width: 8%; } /* Code */
        th:nth-child(2), td:nth-child(2) { width: 20%; text-align: left; } /* Subject Name */
        th:nth-child(3), td:nth-child(3) { width: 5%; } /* Q1 */
        th:nth-child(4), td:nth-child(4) { width: 5%; } /* Q2 */
        th:nth-child(5), td:nth-child(5) { width: 5%; } /* Q3 */
        th:nth-child(6), td:nth-child(6) { width: 5%; } /* Q4 */
        th:nth-child(7), td:nth-child(7) { width: 5%; } /* Q5 */
        th:nth-child(8), td:nth-child(8) { width: 5%; } /* Q6 */
        th:nth-child(9), td:nth-child(9) { width: 5%; } /* Q7 */
        th:nth-child(10), td:nth-child(10) { width: 5%; } /* Q8 */
        th:nth-child(11), td:nth-child(11) { width: 5%; } /* Q9 */
        th:nth-child(12), td:nth-child(12) { width: 5%; } /* Q10 */
        th:nth-child(13), td:nth-child(13) { width: 5%; } /* Q11 */
        th:nth-child(14), td:nth-child(14) { width: 7%; } /* Average */
        .questions-section { 
            margin-top: 30px; 
        }
        .questions-title { 
            font-size: 16pt; 
            font-weight: bold; 
            text-align: center; 
            text-decoration: underline; 
            margin-bottom: 20px; 
        }
        .question-item { 
            margin-bottom: 5px; 
            font-size: 10pt; 
            line-height: 1.3;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="college-name">Government Institute of Electronics</div>
        <div class="college-address">Secunderabad - 500 015, Telangana State, India</div>
        <div class="document-title">Academic Performance Report</div>
        <div class="document-info">Academic Year: ${selectedAcademicYear} | Branch: ${selectedBranch} | Generated: ${new Date().toLocaleDateString('en-IN')}</div>
    </div>
    
    <div style="margin-bottom: 25px;">
        <p><strong>Report Summary:</strong> This document presents a comprehensive analysis of faculty performance based on student feedback across all semesters for the ${selectedBranch} department during Academic Year ${selectedAcademicYear}.</p>
    </div>
`;

    // Add year sections
    const sortedYears = Object.keys(reportData).sort((a, b) => parseInt(b) - parseInt(a));
    
    for (const pinYear of sortedYears) {
      const yearData = reportData[pinYear];
      if (!yearData) continue;
      
      htmlContent += `
    <div class="year-section">
        <div class="year-title">${yearData.year} Batch - ${yearData.level}</div>
        <p><strong>Academic Level:</strong> ${yearData.semesterDescription || `Semesters: ${(yearData.semesters || []).join(', ')}`}</p>`;
      
      // Add semester data
      const sortedSemesters = (yearData.semesters || []).sort((a, b) => a - b);
      
      for (const semester of sortedSemesters) {
        const semData = yearData.semesterData?.[semester];
        if (!semData || !semData.subjects) continue;
        
        htmlContent += `
        <div class="semester-title">${yearData.year} Batch - ${yearData.level} - Semester ${semester}</div>`;
        
        // Add subject data in table format with better sizing
        htmlContent += '<table border="1" style="width: 100%; border-collapse: collapse; margin: 15px 0; font-size: 8pt; table-layout: fixed;">';
        htmlContent += '<thead>';
        htmlContent += '<tr style="background-color: #f0f0f0;">';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 8%; font-size: 8pt;">Code</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 20%; font-size: 8pt;">Subject Name</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q1</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q2</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q3</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q4</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q5</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q6</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q7</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q8</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q9</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q10</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q11</th>';
        htmlContent += '<th style="border: 1px solid black; padding: 4px; text-align: center; width: 7%; font-size: 8pt;">Avg</th>';
        htmlContent += '</tr>';
        htmlContent += '</thead>';
        htmlContent += '<tbody>';
        
        for (const subject of semData.subjects) {
          if (!subject) continue;
          
          htmlContent += '<tr>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.subcode || 'N/A') + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: left; font-size: 8pt; word-wrap: break-word;">' + (subject.subject || 'Unknown Subject') + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q1 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q2 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q3 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q4 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q5 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q6 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q7 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q8 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q9 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q10 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">' + (subject.questionAverages?.q11 || 0).toFixed(1) + '</td>';
          htmlContent += '<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt; font-weight: bold;">' + (subject.overallAverage || 0).toFixed(2) + '</td>';
          htmlContent += '</tr>';
        }
        
        htmlContent += '</tbody>';
        htmlContent += '</table>';
      }
      
      htmlContent += `
    </div>`;
    }

    // Add questions reference
    htmlContent += `
    <div class="questions-section">
        <div class="questions-title">Feedback Questions Reference</div>
        <p style="text-align: center; margin-bottom: 15px; font-size: 10pt;">Complete list of all 11 feedback evaluation criteria</p>
        
        <div style="font-size: 10pt; line-height: 1.3;">
        <div class="question-item"><strong>Q1:</strong> How the Teacher covered entire Syllabus as prescribed by University/College/Board?</div>
        <div class="question-item"><strong>Q2:</strong> How the Teacher covered relevant topics beyond syllabus?</div>
        <div class="question-item"><strong>Q3:</strong> Effectiveness of Teacher in terms of Technical Content / Course Material</div>
        <div class="question-item"><strong>Q4:</strong> Effectiveness of Teacher in terms of Communication and Presentation Skills</div>
        <div class="question-item"><strong>Q5:</strong> Effectiveness of Teacher in terms of use of Technology</div>
        <div class="question-item"><strong>Q6:</strong> Pace on which contents were covered</div>
        <div class="question-item"><strong>Q7:</strong> Motivation and Inspiration for students to learn</div>
        <div class="question-item"><strong>Q8:</strong> Support for the development of Students skill in terms of Practical Demonstration</div>
        <div class="question-item"><strong>Q9:</strong> Support for the development of Students skill in terms of Hands on Training</div>
        <div class="question-item"><strong>Q10:</strong> Clarity of expectations of students</div>
        <div class="question-item"><strong>Q11:</strong> Willingness to offer help and advice to Students</div>
        </div>
        
        <div style="margin-top: 15px; padding: 10px; border: 1px solid #000; font-size: 10pt;">
            <p><strong>Rating Scale:</strong> 1 = Poor | 2 = Below Average | 3 = Average | 4 = Good | 5 = Excellent</p>
        </div>
    </div>

    <div class="footer">
        <p>© 2025 Team SYE - GIOES Academic Year Report System</p>
        <p>Document Generated: ${new Date().toLocaleString('en-IN')} | System: GIOE Faculty Feedback Management</p>
    </div>
</body>
</html>`;

    return htmlContent;
  };

  const generateActionReportWord = (aiActionsData: any) => {
    // Generate clean letter format without boxes
    let htmlContent = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Faculty Action Plan - ${selectedAcademicYear}</title>
    <style>
        body { 
            font-family: 'Times New Roman', serif; 
            font-size: 12pt; 
            line-height: 1.8; 
            margin: 1in; 
            color: #000;
        }
        .header { 
            text-align: center; 
            margin-bottom: 40px; 
            border-bottom: 2px solid #000; 
            padding-bottom: 20px; 
        }
        .college-name { 
            font-size: 18pt; 
            font-weight: bold; 
            text-transform: uppercase; 
            margin-bottom: 15px; 
            letter-spacing: 1px;
        }
        .college-address { 
            font-size: 12pt; 
            margin-bottom: 15px; 
        }
        .document-title { 
            font-size: 16pt; 
            font-weight: bold; 
            text-decoration: underline; 
            margin: 25px 0 15px; 
        }
        .document-info { 
            font-size: 12pt; 
            margin-bottom: 25px; 
        }
        .letter-content { 
            margin-bottom: 40px; 
            line-height: 1.8;
        }
        .year-section { 
            margin-bottom: 40px; 
        }
        .year-title { 
            font-size: 14pt; 
            font-weight: bold; 
            margin: 30px 0 15px; 
            text-decoration: underline;
        }
        .semester-title { 
            font-size: 13pt; 
            font-weight: bold; 
            margin: 35px 0 20px; 
            text-align: center; 
            page-break-before: always; 
            text-decoration: underline;
        }
        .subject-section { 
            margin-bottom: 35px; 
            padding: 0;
            border: none;
        }
        .subject-title { 
            font-size: 13pt; 
            font-weight: bold; 
            text-decoration: underline; 
            margin-bottom: 15px; 
        }
        .subject-info { 
            font-size: 11pt; 
            margin-bottom: 15px; 
            line-height: 1.6;
        }
        .recommendation-text { 
            font-size: 11pt; 
            line-height: 1.8; 
            margin: 15px 0; 
            text-align: justify; 
        }
        .signature-section { 
            margin-top: 25px; 
            border-top: 1px solid #000; 
            padding-top: 20px; 
        }
        .signature-line { 
            border-bottom: 1px solid #000; 
            height: 25px; 
            margin: 15px 0 8px; 
        }
        .excellent-section { 
            margin-bottom: 35px; 
            padding: 0;
            border: none;
            background: none;
        }
        .footer { 
            margin-top: 50px; 
            border-top: 2px solid #000; 
            padding-top: 25px; 
            font-size: 11pt; 
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="college-name">Government Institute of Electronics</div>
        <div class="college-address">Secunderabad - 500 015, Telangana State, India</div>
        <div class="document-title">Faculty Performance Action Plan</div>
        <div class="document-info">Academic Year: ${selectedAcademicYear} | Branch: ${selectedBranch}</div>
    </div>
    
    <div class="letter-content">
        <p style="margin-bottom: 15px;"><strong>To,</strong></p>
        <p style="margin-bottom: 15px;">The Faculty Members, ${selectedBranch} Department</p>
        <p style="margin-bottom: 15px;"><strong>Subject:</strong> Action Plan for Performance Improvement Based on Student Feedback Analysis</p>
        <p style="margin-bottom: 15px;">Dear Faculty Members,</p>
        <p style="margin-bottom: 25px; text-align: justify;">Based on the comprehensive analysis of student feedback for Academic Year ${selectedAcademicYear}, the following subjects have been identified as requiring focused improvement efforts. Please review the recommendations and implement the suggested action plans.</p>
    </div>
`;

    // Add year sections
    const sortedYears = Object.keys(reportData).sort((a, b) => parseInt(b) - parseInt(a));
    
    for (const pinYear of sortedYears) {
      const yearData = reportData[pinYear];
      if (!yearData) continue;
      
      htmlContent += `
    <div class="year-section">
        <div class="year-title">${yearData.year} Batch - ${yearData.level}</div>
        <p style="margin-bottom: 25px;"><strong>Academic Level:</strong> ${yearData.semesterDescription || `Semesters: ${(yearData.semesters || []).join(', ')}`}</p>`;
      
      // Add semester data
      const sortedSemesters = (yearData.semesters || []).sort((a, b) => a - b);
      
      for (const semester of sortedSemesters) {
        const semesterData = yearData.semesterData?.[semester];
        if (!semesterData || !semesterData.subjects) continue;
        
        // Filter subjects to only show those that need improvement
        const subjectsNeedingImprovement = semesterData.subjects.filter(subject => {
          if (!subject || !subject.questionAverages) return false;
          return subject.overallAverage < 4.0;
        });
        
        htmlContent += `
        <div class="semester-title">${yearData.year} Batch - ${yearData.level} - Semester ${semester}</div>`;
        
        // Check if semester has good performance (no subjects need improvement)
        if (subjectsNeedingImprovement.length === 0) {
          const semesterAverage = semesterData.averagePerformance || 0;
          const excellentSubjects = semesterData.subjects.filter(subject => subject.overallAverage >= 4.5).length;
          const goodSubjects = semesterData.subjects.filter(subject => subject.overallAverage >= 4.0 && subject.overallAverage < 4.5).length;
          
          htmlContent += `
        <div class="excellent-section">
            <div class="subject-title">🎉 EXCELLENT SEMESTER PERFORMANCE</div>
            <div class="subject-info">
                <strong>Semester Average:</strong> ${semesterAverage.toFixed(2)}/5.0 | 
                <strong>Total Subjects:</strong> ${semesterData.subjects.length} | 
                <strong>Status:</strong> ALL SUBJECTS PERFORMING WELL
            </div>
            
            <div class="recommendation-text">
                <strong>CONGRATULATIONS!</strong><br><br>
                
                <strong>PERFORMANCE SUMMARY:</strong><br>
                This semester demonstrates exceptional teaching effectiveness with all ${semesterData.subjects.length} subjects achieving satisfactory performance levels (≥4.0/5.0). 
                ${excellentSubjects > 0 ? `${excellentSubjects} subjects achieved excellent ratings (≥4.5/5.0), ` : ''}
                ${goodSubjects > 0 ? `${goodSubjects} subjects achieved good ratings (4.0-4.4/5.0), ` : ''}
                indicating strong faculty commitment and effective pedagogical practices.<br><br>
                
                <strong>RECOGNITION:</strong><br>
                • All faculty members have successfully maintained high teaching standards<br>
                • Student feedback reflects positive learning experiences across all subjects<br>
                • No immediate improvement actions required for this semester<br>
                • Faculty performance meets and exceeds institutional expectations<br><br>
                
                <strong>RECOMMENDATIONS FOR CONTINUED EXCELLENCE:</strong><br>
                • Continue implementing current successful teaching methodologies<br>
                • Share best practices with colleagues in faculty development sessions<br>
                • Maintain regular student engagement and feedback collection<br>
                • Consider mentoring junior faculty members<br>
                • Explore opportunities for curriculum innovation and enhancement<br><br>
                
                <strong>ACKNOWLEDGMENT:</strong><br>
                The department acknowledges the outstanding performance of all faculty members in Semester ${semester}. 
                This achievement reflects the dedication to academic excellence and commitment to student success.
            </div>
            
            <div class="signature-section">
                <p style="margin-bottom: 15px;"><strong>Faculty Recognition</strong></p>
                <div class="signature-line"></div>
                <p style="text-align: center; font-weight: bold; margin-bottom: 10px;">Collective Faculty Achievement - Semester ${semester}</p>
                <p style="text-align: center; margin-bottom: 20px;">
                    All faculty members are commended for maintaining excellent teaching standards and contributing to positive student learning outcomes.
                </p>
            </div>
        </div>`;
        } else {
          // Add subjects that need improvement (< 4.0)
          for (const subject of subjectsNeedingImprovement) {
            const actionData = aiActionsData[pinYear]?.[semester]?.[subject.subcode];
            
            // Show which specific questions need improvement
            const poorQuestions = [];
            for (let q = 1; q <= 11; q++) {
              const qKey = `q${q}`;
              if (subject.questionAverages && subject.questionAverages[qKey] && subject.questionAverages[qKey] < 4.0) {
                poorQuestions.push(`Q${q}: ${subject.questionAverages[qKey].toFixed(2)}`);
              }
            }
            
            htmlContent += `
        <div class="subject-section">
            <div class="subject-title">${subject.subject || 'Unknown Subject'}</div>
            <div class="subject-info">
                <strong>Subject Code:</strong> ${subject.subcode || 'N/A'} | 
                <strong>Overall Rating:</strong> ${(subject.overallAverage || 0).toFixed(2)}/5.0 | 
                <strong>Status:</strong> REQUIRES IMPROVEMENT
            </div>
            ${poorQuestions.length > 0 ? `<div class="subject-info"><strong>Areas needing attention:</strong> ${poorQuestions.join(', ')}</div>` : ''}
            
            <div class="recommendation-text">`;
            
            const actionMessage = actionData?.message || 'Detailed improvement recommendations are being prepared. Please consult with the Head of Department for specific action items.';
            htmlContent += actionMessage.replace(/\n/g, '<br>');
            
            htmlContent += `</div>
            
            <div class="signature-section">
                <p style="margin-bottom: 15px;"><strong>Faculty Acknowledgment:</strong></p>
                <p style="margin-bottom: 20px;">I acknowledge receipt of this action plan and commit to implementing the recommended improvements.</p>
                
                <table style="width: 100%; border: none; margin-top: 20px;">
                    <tr>
                        <td style="width: 50%; border: none; padding: 0; vertical-align: top;">
                            <div class="signature-line"></div>
                            <p style="text-align: center; font-size: 10pt; margin-top: 5px;">Faculty Signature</p>
                        </td>
                        <td style="width: 50%; border: none; padding: 0; vertical-align: top;">
                            <div class="signature-line"></div>
                            <p style="text-align: center; font-size: 10pt; margin-top: 5px;">Date</p>
                        </td>
                    </tr>
                </table>
            </div>
        </div>`;
          }
        }
      }
      
      htmlContent += `
    </div>`;
    }

    htmlContent += `
    <div class="footer">
        <p style="margin-bottom: 15px; text-align: justify;"><strong>Note:</strong> This document is generated based on student feedback analysis and is intended for internal academic improvement purposes only. All faculty members are requested to treat this information confidentially and implement the recommended actions in consultation with the department.</p>
        
        <div style="text-align: center; margin-top: 30px;">
            <p style="font-size: 10pt; margin-bottom: 8px;">This is a computer-generated document. For queries, contact Academic Section, GIOE Secunderabad.</p>
            <p style="font-size: 10pt;">Document Generated on: ${new Date().toLocaleString('en-IN')} | System: GIOE Faculty Feedback Management System</p>
        </div>
    </div>
</body>
</html>`;

    return htmlContent;
  };

  const generateActionReportHTML = (aiActionsData: any) => {
    let htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Faculty Action Plan - ${selectedAcademicYear}</title>
  <style>
    * { 
      margin: 0; 
      padding: 0; 
      box-sizing: border-box; 
    }
    
    body { 
      font-family: 'Times New Roman', serif; 
      padding: 20mm 15mm; 
      background: white; 
      color: #000; 
      line-height: 1.6; 
      font-size: 11pt; 
    }
    
    .letterhead { 
      text-align: center; 
      margin-bottom: 15mm; 
      border-bottom: 2px solid #000; 
      padding-bottom: 10mm; 
    }
    
    .college-name { 
      font-size: 20pt; 
      font-weight: bold; 
      color: #000; 
      margin-bottom: 5mm; 
      text-transform: uppercase; 
      letter-spacing: 1px;
    }
    
    .college-address { 
      font-size: 11pt; 
      color: #000; 
      margin-bottom: 3mm; 
    }
    
    .document-title { 
      font-size: 16pt; 
      font-weight: bold; 
      color: #000; 
      margin: 10mm 0 5mm; 
      text-decoration: underline; 
    }
    
    .document-info { 
      font-size: 11pt; 
      color: #000; 
      margin-bottom: 10mm; 
    }
    
    .semester-section { 
      page-break-before: always; 
      margin-bottom: 0;
    }
    
    .semester-title { 
      font-size: 14pt; 
      font-weight: bold; 
      color: #000; 
      margin-bottom: 8mm; 
      text-align: center; 
      text-decoration: underline; 
    }
    
    .subject-section { 
      margin-bottom: 15mm; 
      padding: 0;
      border: none;
    }
    
    .subject-header { 
      margin-bottom: 5mm; 
      padding: 0;
      border: none;
      background: none;
    }
    
    .subject-title { 
      font-size: 12pt; 
      font-weight: bold; 
      color: #000; 
      margin-bottom: 2mm; 
      text-decoration: underline;
    }
    
    .subject-info { 
      font-size: 10pt; 
      color: #000; 
      margin-bottom: 3mm;
    }
    
    .recommendation-text { 
      font-size: 10pt; 
      line-height: 1.6; 
      color: #000; 
      padding: 0; 
      border: none; 
      background: none; 
      margin: 3mm 0; 
      text-align: justify;
    }
    @media print { 
      * { 
        -webkit-print-color-adjust: exact; 
        color-adjust: exact; 
        print-color-adjust: exact;
      }
      
      body { 
        padding: 20mm 15mm; 
        font-size: 11pt; 
        color: #000; 
        background: white; 
        line-height: 1.6;
      } 
      
      .college-name { 
        color: #000; 
        font-weight: bold; 
        font-size: 18pt;
      }
      
      .college-address { 
        color: #000; 
        font-size: 11pt;
      }
      
      .document-title { 
        color: #000; 
        font-weight: bold; 
        font-size: 16pt;
      }
      
      .document-info { 
        color: #000; 
        font-size: 11pt;
      }
      
      .semester-section { 
        page-break-before: always;
        margin-bottom: 0;
      }
      
      .semester-title { 
        color: #000; 
        font-weight: bold; 
        font-size: 14pt;
        text-align: center;
        margin-bottom: 8mm;
      }
      
      .subject-section { 
        margin-bottom: 15mm;
        padding: 0;
        border: none;
        background: none;
      }
      
      .subject-header { 
        margin-bottom: 5mm;
        padding: 0;
        border: none;
        background: none;
      }
      
      .subject-title { 
        color: #000; 
        font-weight: bold; 
        font-size: 12pt;
        text-decoration: underline;
      }
      
      .subject-info { 
        color: #000; 
        font-size: 10pt;
      }
      
      .recommendation-text { 
        color: #000;
        font-size: 10pt;
        padding: 0;
        border: none;
        background: none;
        line-height: 1.6;
        text-align: justify;
      }
      
      @page { 
        margin: 15mm; 
        size: A4; 
      }
    }
  </style>
</head>
<body>
  <div class="letterhead">
    <div class="college-name">Government Institute of Electronics</div>
    <div class="college-address">Secunderabad - 500 015, Telangana State, India</div>
    <div class="document-title">Faculty Performance Action Plan</div>
    <div class="document-info">Academic Year: ${selectedAcademicYear} | Branch: ${selectedBranch}</div>
  </div>
  
  <div class="ref-section">
    <div class="ref-line"><strong>Ref No:</strong> GIOE/ACAD/${selectedAcademicYear.replace('-', '')}/${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}</div>
    <div class="ref-line"><strong>Date:</strong> ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' })}</div>
    <div class="ref-line"><strong>Subject:</strong> Faculty Performance Improvement Action Plan - ${selectedBranch} Department</div>
  </div>
  
  <div style="margin-bottom: 8mm; font-size: 10px; text-align: justify;">
    <p><strong>To,</strong></p>
    <p style="margin: 2mm 0;">The Faculty Members, ${selectedBranch} Department</p>
    <p style="margin: 4mm 0 2mm;"><strong>Subject:</strong> Action Plan for Performance Improvement Based on Student Feedback Analysis</p>
    <p style="margin: 3mm 0;">Dear Faculty Members,</p>
    <p style="margin: 3mm 0;">Based on the comprehensive analysis of student feedback for Academic Year ${selectedAcademicYear}, the following subjects have been identified as requiring focused improvement efforts. Please review the recommendations and implement the suggested action plans.</p>
  </div>`;

    // Add year sections
    const sortedYears = Object.keys(reportData).sort((a, b) => parseInt(b) - parseInt(a));
    
    for (const pinYear of sortedYears) {
      const yearData = reportData[pinYear];
      if (!yearData) continue;
      
      htmlContent += `
  <div style="margin-bottom: 15px;">
    <h2 style="color: #1e40af; font-size: 22px; margin-bottom: 10px; text-align: center; padding: 8px; background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%); border-radius: 8px;">
      ${yearData.year} Batch - ${yearData.level}<br>
      <span style="font-size: 14px; font-weight: normal; opacity: 0.8;">${yearData.semesterDescription || `Semesters: ${yearData.semesters?.join(', ') || 'N/A'}`}</span>
    </h2>`;
      
      // Add semester data
      const sortedSemesters = (yearData.semesters || []).sort((a, b) => a - b);
      
      for (let semIndex = 0; semIndex < sortedSemesters.length; semIndex++) {
        const semester = sortedSemesters[semIndex];
        const semesterData = yearData.semesterData?.[semester];
        if (!semesterData || !semesterData.subjects) continue;
        
        // Filter subjects to only show those that need improvement
        // Subjects with overall average below 4.0 need improvement
        const subjectsNeedingImprovement = semesterData.subjects.filter(subject => {
          if (!subject || !subject.questionAverages) return false;
          
          // Include subjects with overall average < 4.0 (below good performance)
          return subject.overallAverage < 4.0;
        });
        
        htmlContent += `
    <div class="semester-section">
      <div class="semester-title">${yearData.year} Batch - ${yearData.level} - Semester ${semester}</div>`;
        
        // Check if semester has good performance (no subjects need improvement)
        if (subjectsNeedingImprovement.length === 0) {
          // Calculate average performance for the semester
          const semesterAverage = semesterData.averagePerformance || 0;
          const excellentSubjects = semesterData.subjects.filter(subject => subject.overallAverage >= 4.5).length;
          const goodSubjects = semesterData.subjects.filter(subject => subject.overallAverage >= 4.0 && subject.overallAverage < 4.5).length;
          
          htmlContent += `
      <div class="subject-section">
        <div class="subject-header">
          <div class="subject-title">🎉 EXCELLENT SEMESTER PERFORMANCE</div>
          <div class="subject-info">
            Semester Average: ${semesterAverage.toFixed(2)}/5.0 | Total Subjects: ${semesterData.subjects.length} | Status: ALL SUBJECTS PERFORMING WELL
          </div>
        </div>
        
        <div class="recommendation-text">
          <strong>CONGRATULATIONS!</strong><br><br>
          
          <strong>PERFORMANCE SUMMARY:</strong><br>
          This semester demonstrates exceptional teaching effectiveness with all ${semesterData.subjects.length} subjects achieving satisfactory performance levels (≥4.0/5.0). 
          ${excellentSubjects > 0 ? `${excellentSubjects} subjects achieved excellent ratings (≥4.5/5.0), ` : ''}
          ${goodSubjects > 0 ? `${goodSubjects} subjects achieved good ratings (4.0-4.4/5.0), ` : ''}
          indicating strong faculty commitment and effective pedagogical practices.<br><br>
          
          <strong>RECOGNITION:</strong><br>
          • All faculty members have successfully maintained high teaching standards<br>
          • Student feedback reflects positive learning experiences across all subjects<br>
          • No immediate improvement actions required for this semester<br>
          • Faculty performance meets and exceeds institutional expectations<br><br>
          
          <strong>RECOMMENDATIONS FOR CONTINUED EXCELLENCE:</strong><br>
          • Continue implementing current successful teaching methodologies<br>
          • Share best practices with colleagues in faculty development sessions<br>
          • Maintain regular student engagement and feedback collection<br>
          • Consider mentoring junior faculty members<br>
          • Explore opportunities for curriculum innovation and enhancement<br><br>
          
          <strong>ACKNOWLEDGMENT:</strong><br>
          The department acknowledges the outstanding performance of all faculty members in Semester ${semester}. 
          This achievement reflects the dedication to academic excellence and commitment to student success.
        </div>
        
        <div style="margin-top: 10mm; border-top: 1pt solid #000; padding-top: 5mm; text-align: center;">
          <p style="margin-bottom: 8mm;"><strong>Faculty Recognition</strong></p>
          <div style="border-bottom: 1pt solid #000; margin-bottom: 4mm; height: 15mm; width: 60%; margin: 0 auto;"></div>
          <div style="font-size: 9pt; font-weight: bold;">Collective Faculty Achievement - Semester ${semester}</div>
          <div style="margin-top: 3mm; font-size: 10pt;">
            All faculty members are commended for maintaining excellent teaching standards and contributing to positive student learning outcomes.
          </div>
        </div>
      </div>`;
        } else {
          // Add subjects that need improvement (< 4.0)
          for (const subject of subjectsNeedingImprovement) {
          const actionData = aiActionsData[pinYear]?.[semester]?.[subject.subcode];
          
          // Show which specific questions need improvement
          const poorQuestions = [];
          for (let q = 1; q <= 11; q++) {
            const qKey = `q${q}`;
            if (subject.questionAverages && subject.questionAverages[qKey] && subject.questionAverages[qKey] < 4.0) {
              poorQuestions.push(`Q${q}: ${subject.questionAverages[qKey].toFixed(2)}`);
            }
          }
          
          htmlContent += `
      <div class="subject-section">
        <div class="subject-header">
          <div class="subject-title">${subject.subject || 'Unknown Subject'}</div>
          <div class="subject-info">
            Subject Code: ${subject.subcode || 'N/A'} | Overall Rating: ${(subject.overallAverage || 0).toFixed(2)}/5.0 | Status: REQUIRES IMPROVEMENT
          </div>
          ${poorQuestions.length > 0 ? `<div style="font-size: 9pt; margin-top: 2mm;">Areas needing attention: ${poorQuestions.join(', ')}</div>` : ''}
        </div>
        
        <div class="recommendation-text">`;
          
          const actionMessage = actionData?.message || 'Detailed improvement recommendations are being prepared. Please consult with the Head of Department for specific action items.';
          htmlContent += actionMessage.replace(/\n/g, '<br>');
          
          htmlContent += `</div>
        
        <div style="margin-top: 8mm; border-top: 1pt solid #000; padding-top: 5mm;">
          <p style="margin-bottom: 3mm;"><strong>Faculty Acknowledgment:</strong></p>
          <p style="margin-bottom: 10mm;">I acknowledge receipt of this action plan and commit to implementing the recommended improvements.</p>
          <div style="display: flex; justify-content: space-between; margin-top: 10mm;">
            <div style="width: 40%;">
              <div style="border-bottom: 1pt solid #000; height: 8mm;"></div>
              <div style="text-align: center; font-size: 9pt; margin-top: 2mm;">Faculty Signature</div>
            </div>
            <div style="width: 30%;">
              <div style="border-bottom: 1pt solid #000; height: 8mm;"></div>
              <div style="text-align: center; font-size: 9pt; margin-top: 2mm;">Date</div>
            </div>
          </div>
        </div>
      </div>`;
          }
        }
        
        htmlContent += `
    </div>`;
      }
      
      htmlContent += `
  </div>`;
    }

    htmlContent += `
  <div style="margin-top: 30px; padding-top: 15px; border-top: 2px solid #000; font-size: 11px;">
    <div style="margin-bottom: 15px;">
      <p><strong>Note:</strong> This document is generated based on student feedback analysis and is intended for internal academic improvement purposes only. All faculty members are requested to treat this information confidentially and implement the recommended actions in consultation with the department.</p>
    </div>
    <div style="text-align: center; margin-top: 20px;">
      <p style="font-size: 10px;">This is a computer-generated document. For queries, contact Academic Section, GIOE Secunderabad.</p>
      <p style="font-size: 10px; margin-top: 5px;">Document Generated on: ${new Date().toLocaleString('en-IN')} | System: GIOE Faculty Feedback Management System</p>
    </div>
  </div>
</body>
</html>`;

    return htmlContent;
  };

  const generateAcademicReportHTML = () => {
    // Build HTML content step by step to avoid template literal parsing issues
    let htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Academic Performance Report - ${selectedAcademicYear}</title>
  <style>
    * { 
      margin: 0; 
      padding: 0; 
      box-sizing: border-box; 
    }
    
    body { 
      font-family: 'Times New Roman', serif; 
      padding: 20mm 15mm; 
      background: white; 
      color: #000; 
      line-height: 1.6; 
      font-size: 11pt; 
    }
    
    .letterhead { 
      text-align: center; 
      margin-bottom: 15mm; 
      border-bottom: 2px solid #000; 
      padding-bottom: 10mm; 
    }
    
    .college-name { 
      font-size: 20pt; 
      font-weight: bold; 
      color: #000; 
      margin-bottom: 5mm; 
      text-transform: uppercase; 
      letter-spacing: 1px;
    }
    
    .college-address { 
      font-size: 11pt; 
      color: #000; 
      margin-bottom: 3mm; 
    }
    
    .document-title { 
      font-size: 16pt; 
      font-weight: bold; 
      color: #000; 
      margin: 10mm 0 5mm; 
      text-decoration: underline; 
    }
    
    .document-info { 
      font-size: 11pt; 
      color: #000; 
      margin-bottom: 10mm; 
    }
    
    .semester-section { 
      page-break-before: always; 
      margin-bottom: 0;
    }
    
    .semester-title { 
      font-size: 14pt; 
      font-weight: bold; 
      color: #000; 
      margin-bottom: 8mm; 
      text-align: center; 
      text-decoration: underline; 
    }
    
    table { 
      width: 100%; 
      border-collapse: collapse; 
      border: 1.5pt solid #000; 
      font-size: 9pt; 
      margin: 5mm 0;
      table-layout: fixed;
    }
    
    thead { 
      background: #e8e8e8; 
    }
    
    th { 
      border: 1pt solid #000; 
      padding: 3mm 1.5mm; 
      text-align: center; 
      font-weight: bold; 
      color: #000;
      font-size: 8pt;
      vertical-align: middle;
    }
    
    td { 
      border: 1pt solid #000; 
      padding: 2.5mm 1.5mm; 
      text-align: center; 
      color: #000;
      font-size: 8pt;
      vertical-align: middle;
    }
    @media print { 
      * { 
        -webkit-print-color-adjust: exact; 
        color-adjust: exact; 
        print-color-adjust: exact;
      }
      
      body { 
        padding: 20mm 15mm; 
        font-size: 11pt; 
        color: #000; 
        background: white; 
        line-height: 1.6;
      } 
      
      .college-name { 
        color: #000; 
        font-weight: bold; 
        font-size: 18pt;
      }
      
      .college-address { 
        color: #000; 
        font-size: 11pt;
      }
      
      .document-title { 
        color: #000; 
        font-weight: bold; 
        font-size: 16pt;
      }
      
      .document-info { 
        color: #000; 
        font-size: 11pt;
      }
      
      .semester-section { 
        page-break-before: always;
        margin-bottom: 0;
      }
      
      .semester-title { 
        color: #000; 
        font-weight: bold; 
        font-size: 14pt;
        text-align: center;
        margin-bottom: 8mm;
      }
      
      table { 
        width: 100%;
        border: 1.5pt solid #000;
        color: #000;
        font-size: 9pt;
        margin: 5mm 0;
        table-layout: fixed;
        border-collapse: collapse;
      }
      
      thead { 
        background: #e8e8e8; 
      }
      
      th { 
        border: 1pt solid #000; 
        color: #000;
        font-weight: bold;
        padding: 3mm 1.5mm;
        font-size: 8pt;
        text-align: center;
        vertical-align: middle;
      }
      
      td { 
        border: 1pt solid #000; 
        color: #000;
        padding: 2.5mm 1.5mm;
        font-size: 8pt;
        text-align: center;
        vertical-align: middle;
      }
      
      /* Subject name column - left aligned */
      th:nth-child(2),
      td:nth-child(2) {
        text-align: left;
        padding-left: 3mm;
      }
      @page { 
        margin: 15mm !important; 
        size: A4; 
      }
      
      /* Prevent table compression and ensure full width usage */
      .semester-section table {
        width: 100% !important;
        table-layout: fixed !important;
        border-spacing: 0 !important;
        page-break-inside: avoid !important;
      }
      
      .semester-section th,
      .semester-section td {
        overflow: visible !important;
        text-overflow: clip !important;
        white-space: nowrap !important;
      }
      
      /* Subject name column should wrap */
      .semester-section th:nth-child(2),
      .semester-section td:nth-child(2) {
        white-space: normal !important;
        word-wrap: break-word !important;
        text-align: left !important;
        padding-left: 3mm !important;
      }
    }

  </style>
</head>
<body>
  <div class="letterhead">
    <div class="college-name">Government Institute of Electronics</div>
    <div class="college-address">Secunderabad - 500 015, Telangana State, India</div>
    <div class="document-title">Academic Performance Report</div>
    <div class="document-info">Academic Year: ${selectedAcademicYear} | Branch: ${selectedBranch} | Generated: ${new Date().toLocaleDateString('en-IN')}</div>
  </div>
  
  <div style="margin-bottom: 6mm; font-size: 10px;">
    <p><strong>Report Summary:</strong> This document presents a comprehensive analysis of faculty performance based on student feedback across all semesters for the ${selectedBranch} department during Academic Year ${selectedAcademicYear}.</p>
  </div>`;

    // Add year sections
    const sortedYears = Object.keys(reportData).sort((a, b) => parseInt(b) - parseInt(a));
    
    for (const pinYear of sortedYears) {
      const yearData = reportData[pinYear];
      if (!yearData) continue;
      
      htmlContent += `
  <div class="year-section">
    <div class="year-title">${yearData.year} Batch - ${yearData.level}</div>
    <p><strong>Academic Level:</strong> ${yearData.semesterDescription || `Semesters: ${(yearData.semesters || []).join(', ')}`}</p>`;
      
      // Add semester data - One semester per page
      const sortedSemesters = (yearData.semesters || []).sort((a, b) => a - b);
      
      for (const semester of sortedSemesters) {
        const semData = yearData.semesterData?.[semester];
        if (!semData || !semData.subjects) continue;
        
        htmlContent += `
    <div class="semester-section">
      <div class="semester-title">${yearData.year} Batch - ${yearData.level} - Semester ${semester}</div>
      <table>
        <thead>
          <tr>
            <th style="width: 10%; min-width: 10%; max-width: 10%;">Code</th>
            <th style="width: 30%; min-width: 30%; max-width: 30%;">Subject Name</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q1</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q2</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q3</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q4</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q5</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q6</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q7</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q8</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q9</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q10</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q11</th>
            <th style="width: 6%; min-width: 6%; max-width: 6%;">Avg</th>
            <th style="width: 10%; min-width: 10%; max-width: 10%;">Performance</th>
          </tr>
        </thead>
        <tbody>`;
        
        // Add subject rows
        for (const subject of semData.subjects) {
          if (!subject) continue;
          
          const performanceClass = (subject.performanceLevel || '').toLowerCase().replace(' ', '-');
          
          htmlContent += `
          <tr>
            <td>${subject.subcode || ''}</td>
            <td style="text-align: left; padding-left: 3mm;">${subject.subject || ''}</td>
            <td>${(subject.questionAverages?.q1 || 0).toFixed(1)}</td>
            <td>${(subject.questionAverages?.q2 || 0).toFixed(1)}</td>
            <td>${(subject.questionAverages?.q3 || 0).toFixed(1)}</td>
            <td>${(subject.questionAverages?.q4 || 0).toFixed(1)}</td>
            <td>${(subject.questionAverages?.q5 || 0).toFixed(1)}</td>
            <td>${(subject.questionAverages?.q6 || 0).toFixed(1)}</td>
            <td>${(subject.questionAverages?.q7 || 0).toFixed(1)}</td>
            <td>${(subject.questionAverages?.q8 || 0).toFixed(1)}</td>
            <td>${(subject.questionAverages?.q9 || 0).toFixed(1)}</td>
            <td>${(subject.questionAverages?.q10 || 0).toFixed(1)}</td>
            <td>${(subject.questionAverages?.q11 || 0).toFixed(1)}</td>
            <td><strong>${(subject.overallAverage || 0).toFixed(2)}</strong></td>
            <td>${subject.performanceLevel || 'Unknown'}</td>
          </tr>`;
        }
        
        htmlContent += `
        </tbody>
      </table>
    </div>`;
      }
      
      htmlContent += `
  </div>`;
    }

    // Add questions reference
    htmlContent += `
  <div style="page-break-before: always; margin-top: 15mm;">
    <div style="text-align: center; margin-bottom: 15mm; border-bottom: 2px solid #000; padding-bottom: 8mm;">
      <h1 style="color: #000; margin-bottom: 5mm; font-size: 18px; font-weight: bold;">Feedback Questions Reference</h1>
      <p style="color: #333; font-size: 12px;">Complete list of all 11 feedback evaluation criteria</p>
    </div>
    
    <div style="background: #f8f8f8; padding: 10mm; border: 1px solid #000;">
      <h2 style="color: #000; margin-bottom: 8mm; font-size: 16px; font-weight: bold; border-bottom: 1px solid #000; padding-bottom: 3mm;">Evaluation Questions</h2>
      <ol style="line-height: 1.8; color: #000; padding-left: 8mm; font-size: 11px;">
        <li style="margin-bottom: 4mm;"><strong>Q1:</strong> How the Teacher covered entire Syllabus as prescribed by University/College/Board?</li>
        <li style="margin-bottom: 4mm;"><strong>Q2:</strong> How the Teacher covered relevant topics beyond syllabus?</li>
        <li style="margin-bottom: 4mm;"><strong>Q3:</strong> Effectiveness of Teacher in terms of Technical Content / Course Material</li>
        <li style="margin-bottom: 4mm;"><strong>Q4:</strong> Effectiveness of Teacher in terms of Communication and Presentation Skills</li>
        <li style="margin-bottom: 4mm;"><strong>Q5:</strong> Effectiveness of Teacher in terms of use of Technology</li>
        <li style="margin-bottom: 4mm;"><strong>Q6:</strong> Pace on which contents were covered</li>
        <li style="margin-bottom: 4mm;"><strong>Q7:</strong> Motivation and Inspiration for students to learn</li>
        <li style="margin-bottom: 4mm;"><strong>Q8:</strong> Support for the development of Students skill in terms of Practical Demonstration</li>
        <li style="margin-bottom: 4mm;"><strong>Q9:</strong> Support for the development of Students skill in terms of Hands on Training</li>
        <li style="margin-bottom: 4mm;"><strong>Q10:</strong> Clarity of expectations of students</li>
        <li style="margin-bottom: 4mm;"><strong>Q11:</strong> Willingness to offer help and advice to Students</li>
      </ol>
      
      <div style="margin-top: 10mm; padding: 6mm; background: white; border: 1px solid #000;">
        <h3 style="color: #000; font-weight: bold; margin-bottom: 3mm; font-size: 12px;">Rating Scale</h3>
        <p style="margin: 0; color: #000; font-size: 10px; line-height: 1.4;">
          <strong>1 = Poor</strong> | 
          <strong>2 = Below Average</strong> | 
          <strong>3 = Average</strong> | 
          <strong>4 = Good</strong> | 
          <strong>5 = Excellent</strong>
        </p>
      </div>
    </div>
  </div>

  <div style="margin-top: 15mm; padding-top: 8mm; border-top: 1px solid #000; text-align: center; color: #333; font-size: 10px;">
    <p>© 2025 Team SYE - GIOES Academic Year Report System</p>
    <p style="margin-top: 2mm;">Document Generated: ${new Date().toLocaleString('en-IN')} | System: GIOE Faculty Feedback Management</p>
  </div>
</body>
</html>`;

    return htmlContent;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl">
          <Calendar size={32} className="text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Academic Year Report</h2>
          <p className="text-gray-600">Comprehensive performance analysis by academic year</p>
        </div>
      </div>

      {/* Report Type Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setReportType('academic')}
          className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
            reportType === 'academic'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <FileText size={18} className="inline mr-2" />
          Academic Report
        </button>
        <button
          onClick={() => setReportType('action')}
          className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
            reportType === 'action'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <AlertTriangle size={18} className="inline mr-2" />
          Action Report
        </button>
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Branch *
          </label>
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Choose Branch</option>
            {adminBranches.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Academic Year *
          </label>
          <select
            value={selectedAcademicYear}
            onChange={(e) => setSelectedAcademicYear(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Choose Academic Year</option>
            {ACADEMIC_YEARS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          {selectedAcademicYear && (
            <p className="text-xs text-gray-500 mt-1">
              {selectedAcademicYear}: {parseInt(selectedAcademicYear.split('-')[0]).toString().slice(-2)}xxx PINs (1st year: 1st,2nd sem), {(parseInt(selectedAcademicYear.split('-')[0]) - 1).toString().slice(-2)}xxx PINs (2nd year: 3rd,4th sem), {(parseInt(selectedAcademicYear.split('-')[0]) - 2).toString().slice(-2)}xxx PINs (3rd year: 5th sem)
            </p>
          )}
        </div>
        <div className="flex items-end gap-3">
          <button
            onClick={downloadPDFReport}
            disabled={!reportData || loading || generatingActions}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {generatingActions ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Generating...
              </>
            ) : (
              <>
                <Download size={18} />
                Download PDF
              </>
            )}
          </button>
          <button
            onClick={downloadWordReport}
            disabled={!reportData || loading || generatingActions}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {generatingActions ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Generating...
              </>
            ) : (
              <>
                <FileDown size={18} />
                Download Word
              </>
            )}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Generating academic year report...</p>
        </div>
      ) : !selectedBranch || !selectedAcademicYear ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Calendar size={48} className="mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600">Please select branch and academic year to generate report</p>
        </div>
      ) : !reportData || Object.keys(reportData).length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <FileText size={48} className="mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600">No data found for {selectedBranch} - Academic Year {selectedAcademicYear}</p>
          <p className="text-sm text-gray-500 mt-2">
            Check console for detailed logs or try a different academic year/branch combination.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.keys(reportData).sort((a, b) => parseInt(b) - parseInt(a)).map(pinYear => {
            try {
              const yearData = reportData[pinYear];
              
              if (!yearData) {
                console.warn(`⚠️ No data for year ${pinYear}`);
                return null;
              }
              
              return (
                <div key={pinYear} className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">
                        {yearData.year} Batch - {yearData.level}
                      </h3>
                      <p className="text-gray-600">
                        {yearData.semesterDescription || `Semesters: ${yearData.semesters?.join(', ') || 'No semesters'}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Average Performance</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {yearData.semesterData && Object.keys(yearData.semesterData).length > 0 
                          ? (Object.values(yearData.semesterData).reduce((sum: number, sem: any) => sum + (sem?.averagePerformance || 0), 0) / Object.keys(yearData.semesterData).length).toFixed(2)
                          : '0.00'
                        }
                      </p>
                    </div>
                  </div>

                {(yearData.semesters || []).sort((a: number, b: number) => a - b).map((semester: number) => {
                  const semesterData = yearData.semesterData?.[semester];
                  if (!semesterData) {
                    console.warn(`⚠️ No semester data for semester ${semester}, year ${pinYear}`);
                    return null;
                  }

                  return (
                    <div key={semester} className="mb-8">
                      <h4 className="text-xl font-semibold text-gray-800 mb-4">
                        Semester {semester}
                      </h4>

                      {reportType === 'academic' ? (
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="bg-slate-100">
                                <th className="px-2 py-3 text-left text-xs font-semibold text-gray-700">Subject</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q1</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q2</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q3</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q4</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q5</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q6</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q7</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q8</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q9</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q10</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Q11</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Avg</th>
                                <th className="px-2 py-3 text-center text-xs font-semibold text-gray-700">Performance</th>
                              </tr>
                            </thead>
                            <tbody>
                              {(semesterData.subjects || []).map((subject: any, index: number) => (
                                <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
                                  <td className="px-2 py-3">
                                    <div>
                                      <p className="font-medium text-gray-800 text-sm">{subject.subject}</p>
                                      <p className="text-xs text-gray-500">{subject.subcode}</p>
                                    </div>
                                  </td>

                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q1 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q2 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q3 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q4 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q5 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q6 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q7 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q8 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q9 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q10 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center text-sm text-gray-800">{(subject.questionAverages.q11 || 0).toFixed(1)}</td>
                                  <td className="px-2 py-3 text-center">
                                    <span className="text-sm font-bold text-gray-800">
                                      {subject.overallAverage.toFixed(2)}
                                    </span>
                                  </td>
                                  <td className="px-2 py-3 text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                      subject.performanceLevel === 'Excellent' ? 'bg-green-100 text-green-800' :
                                      subject.performanceLevel === 'Good' ? 'bg-blue-100 text-blue-800' :
                                      subject.performanceLevel === 'Average' ? 'bg-yellow-100 text-yellow-800' :
                                      subject.performanceLevel === 'Below Average' ? 'bg-orange-100 text-orange-800' :
                                      'bg-red-100 text-red-800'
                                    }`}>
                                      {subject.performanceLevel}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-200">
                            Action Report shows ALL subjects with performance analysis. Good performers get recognition, poor performers get improvement actions. Each subject has faculty signature space, and each semester has HOD signature.
                          </p>
                          <div className="grid gap-3">
                            {(semesterData.subjects || []).map((subject: any, index: number) => {
                              if (!subject) return null;
                              const isGood = subject.overallAverage >= 4.0;
                              return (
                                <div key={index} className={`${isGood ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} border rounded-lg p-4`}>
                                  <div className="flex justify-between items-center">
                                    <div>
                                      <h5 className="font-semibold text-gray-800">{subject.subject}</h5>
                                      <p className="text-sm text-gray-600">{subject.subcode} | {subject.responses} responses</p>
                                    </div>
                                    <div className="text-right">
                                      <p className={`text-lg font-bold ${isGood ? 'text-green-600' : 'text-red-600'}`}>
                                        {subject.overallAverage.toFixed(2)}/5.0
                                      </p>
                                      <p className={`text-xs ${isGood ? 'text-green-600' : 'text-red-600'}`}>
                                        {isGood ? 'Good Performance' : 'Needs Improvement'}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
            } catch (error) {
              console.error(`❌ Error rendering year ${pinYear}:`, error);
              return (
                <div key={pinYear} className="bg-red-50 border border-red-200 rounded-xl p-6">
                  <p className="text-red-600">Error displaying data for {pinYear} batch. Check console for details.</p>
                </div>
              );
            }
          })}
        </div>
      )}
    </div>
  );
}