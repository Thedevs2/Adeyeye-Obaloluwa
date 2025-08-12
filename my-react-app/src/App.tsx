import { Route, Routes } from "react-router-dom";
import WelcomeScreen from './pages/WelcomeScreen.tsx';
import SigninScreen from './pages/SigninScreen.tsx';
import Timeline from './pages/Timeline.js';
import ChatInterface from './pages/ChatInterface.tsx';
import Comments from "./pages/Comments.tsx";
import FollowersPage from "./pages/FollowersPage.tsx";
import NotificationScreen from "./pages/NotificationScreen.tsx";
import OnboardingScreen from "./pages/OnboardingScreen.tsx";
import ProfilePage from "./pages/Profile.tsx";
import YourShowsApp from "./pages/YourShowsApp.tsx";
import SignUpForm  from "./pages/SignUpForm.tsx";



import './App.css';
import ProfilePages from "./pages/ProfilePage.tsx";




function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomeScreen />} />
      <Route path="/signin" element={<SigninScreen />} />
      <Route path="/timeline" element={<Timeline />} />
      <Route path="/chat" element={<ChatInterface />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/comments" element={<Comments />} />
      <Route path="/followers" element={<FollowersPage />} />
      <Route path="/notifications" element={<NotificationScreen />} />
      <Route path="/profile-pages" element={<ProfilePages/>} />
      <Route path="/your-shows-app" element={<YourShowsApp />} />
      <Route path="/onboardingScreen" element={<OnboardingScreen />} />
      <Route path="/sign-up" element={<SignUpForm />} />
      {/* Add more routes as needed */}
    </Routes>
  );
}
export default App