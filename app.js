import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { SocialWall } from './components/SocialWall';
import { Challenges } from './components/Challenges';
import { ImpactVisualization } from './components/ImpactVisualization';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

interface UserStats {
  totalPoints: number;
  streak: number;
  weeklyGoal: number;
  weeklyProgress: number;
  badges: string[];
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [userStats, setUserStats] = useState<UserStats>({
    totalPoints: 2210,
    streak: 12,
    weeklyGoal: 15,
    weeklyProgress: 8,
    badges: ['Green Starter', 'Recycling Pro']
  });

  // Initialize dark mode from localStorage or system preference
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    const systemDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedDarkMode !== null) {
      setDarkMode(JSON.parse(savedDarkMode));
    } else {
      setDarkMode(systemDarkMode);
    }
  }, []);

  // Apply dark mode class and save to localStorage
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const checkForNewBadges = (newPoints: number, newStreak: number) => {
    const newBadges = [...userStats.badges];
    
    // Badge logic
    if (newPoints >= 1000 && !newBadges.includes('Point Collector')) {
      newBadges.push('Point Collector');
      toast.success('🏆 New Badge Earned: Point Collector!', {
        description: 'You\'ve earned 1,000+ eco points!',
        style: {
          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
          color: 'white',
          border: 'none',
        },
      });
    }
    
    if (newPoints >= 2500 && !newBadges.includes('Eco Champion')) {
      newBadges.push('Eco Champion');
      toast.success('🏆 New Badge Earned: Eco Champion!', {
        description: 'You\'ve earned 2,500+ eco points!',
        style: {
          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
          color: 'white',
          border: 'none',
        },
      });
    }
    
    if (newStreak >= 7 && !newBadges.includes('Week Warrior')) {
      newBadges.push('Week Warrior');
      toast.success('🏆 New Badge Earned: Week Warrior!', {
        description: 'You\'ve maintained a 7-day streak!',
        style: {
          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
          color: 'white',
          border: 'none',
        },
      });
    }
    
    if (newStreak >= 30 && !newBadges.includes('Green Hero')) {
      newBadges.push('Green Hero');
      toast.success('🏆 New Badge Earned: Green Hero!', {
        description: 'You\'ve maintained a 30-day streak!',
        style: {
          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
          color: 'white',
          border: 'none',
        },
      });
    }
    
    if (userStats.weeklyProgress + 1 >= userStats.weeklyGoal && !newBadges.includes('Goal Achiever')) {
      newBadges.push('Goal Achiever');
      toast.success('🏆 New Badge Earned: Goal Achiever!', {
        description: 'You\'ve reached your weekly goal!',
        style: {
          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
          color: 'white',
          border: 'none',
        },
      });
    }

    return newBadges;
  };

  const handleActionLogged = (action: any, details: string) => {
    const newPoints = userStats.totalPoints + action.points;
    const newStreak = userStats.streak + 1; // Simplified - would normally check if action is from today
    const newWeeklyProgress = userStats.weeklyProgress + 1;
    
    // Check for new badges
    const newBadges = checkForNewBadges(newPoints, newStreak);
    
    // Update user stats
    setUserStats({
      ...userStats,
      totalPoints: newPoints,
      streak: newStreak,
      weeklyProgress: Math.min(newWeeklyProgress, userStats.weeklyGoal),
      badges: newBadges
    });

    // Show success toast with confetti effect
    toast.success(🌱 ${action.name} logged!, {
      description: `+${action.points} points earned! ${details ? Note: ${details} : ''}`,
      style: {
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        color: 'white',
        border: 'none',
      },
    });

    // Show streak celebration with plant growth
    if (newStreak > userStats.streak) {
      setTimeout(() => {
        const getStreakEmoji = (streak: number) => {
          if (streak >= 30) return '🌳';
          if (streak >= 14) return '🌸';
          if (streak >= 7) return '🌿';
          return '🌱';
        };
        
        toast.info(${getStreakEmoji(newStreak)} ${newStreak} day streak!, {
          description: 'Your eco-plant is growing! Keep nurturing it!',
          style: {
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            color: 'white',
            border: 'none',
          },
        });
      }, 1000);
    }

    // Weekly goal completion
    if (newWeeklyProgress >= userStats.weeklyGoal && userStats.weeklyProgress < userStats.weeklyGoal) {
      setTimeout(() => {
        toast.success('🎯 Weekly goal completed!', {
          description: 'Amazing work this week! You\'re a sustainability champion! 🏆',
          style: {
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            color: 'white',
            border: 'none',
          },
        });
      }, 1500);
    }
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard userStats={userStats} onActionLogged={handleActionLogged} />;
      case 'social':
        return <SocialWall />;
      case 'challenges':
        return <Challenges />;
      case 'impact':
        return <ImpactVisualization totalPoints={userStats.totalPoints} streak={userStats.streak} />;
      default:
        return <Dashboard userStats={userStats} onActionLogged={handleActionLogged} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderActiveTab()}
      </main>

      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
        }}
      />
    </div>
  );
}
