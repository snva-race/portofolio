import { LanguageProvider } from './context/LanguageContext'; // sesuaikan path provider jika ada di App.tsx sebelumnya
import Navbar from './components/Navbar/Navbar';
import HomeScreen from './screens/HomeScreen/HomeScreen';
import AboutScreen from './screens/AboutScreen/AboutScreen';
import SkillsScreen from './screens/SkillsScreen/SkillsScreen';
import ProjectsScreen from './screens/ProjectsScreen/ProjectsScreen';
import ExperienceScreen from './screens/ExperienceScreen/ExperienceScreen';
import ContactScreen from './screens/ContactScreen/ContactScreen';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen w-full bg-canvas text-label selection:bg-[#2B59FF]/20 selection:text-[#2B59FF]">
        {/* Progressive Edge Blur di belakang Top Header */}
        <div
          aria-hidden="true"
          className="fixed top-0 inset-x-0 h-24 sm:h-28 z-30 pointer-events-none progressive-blur-top bg-linear-to-b from-(--bg-canvas)/75 to-transparent"
        />

        <Navbar />

        <main className="w-full">
          <HomeScreen />
          <AboutScreen
            previews={{
              skills: <SkillsScreen isPreview />,
              projects: <ProjectsScreen isPreview />,
              experience: <ExperienceScreen isPreview />,
            }}
          />
          <SkillsScreen />
          <ProjectsScreen />
          <ExperienceScreen />
          <ContactScreen />
        </main>

        {/* Progressive Edge Blur di belakang Mobile Bottom Bar */}
        <div
          aria-hidden="true"
          className="fixed bottom-0 inset-x-0 h-24 md:hidden z-30 pointer-events-none progressive-blur-bottom bg-linear-to-t from-(--bg-canvas)/80 to-transparent"
        />
      </div>
    </LanguageProvider>
  );
}