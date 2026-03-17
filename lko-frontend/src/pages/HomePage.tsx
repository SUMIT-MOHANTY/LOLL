import { NavBar, Hero } from '../components';

const HomePage = () => {
  return (
    <div>
      <NavBar />
      <main>
        <Hero />
        {/* Additional sections can be added here */}
      </main>
    </div>
  );
};

export default HomePage;
