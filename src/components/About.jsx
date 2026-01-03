import User from "./User";
const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Welcome to our food delivery platform! We connect you with the best restaurants
            in your area, bringing delicious meals right to your doorstep.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Our Mission</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto">
            To make food delivery seamless and enjoyable for everyone. We strive to provide
            the best service, fastest delivery, and widest selection of restaurants.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Meet the Developer</h2>
          <User />
        </div>
      </div>
    </div>
  );
};
export default About;
