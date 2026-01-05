import Header from "./Header"
import Footer from "./Footer"
import "./AboutPage.css"

function AboutPage() {
  const features = [
    {
      icon: "👁️",
      title: "Real-time Eye Tracking",
      description:
        "Advanced computer vision algorithms monitor eye movements, blink patterns, and gaze direction to detect early signs of fatigue.",
    },
    {
      icon: "🧠",
      title: "AI-Powered Analysis",
      description:
        "Machine learning models trained on thousands of hours of data to accurately identify drowsiness patterns and fatigue indicators.",
    },
    {
      icon: "⚠️",
      title: "Instant Alerts",
      description:
        "Immediate audio and visual warnings when fatigue is detected, helping prevent accidents before they happen.",
    },
    {
      icon: "🛡️",
      title: "Safety First",
      description:
        "Designed with safety as the top priority, our system helps reduce fatigue-related accidents by up to 85%.",
    },
    {
      icon: "🕐",
      title: "24/7 Monitoring",
      description: "Continuous monitoring capabilities that work in various lighting conditions and environments.",
    },
    {
      icon: "👥",
      title: "Multi-User Support",
      description: "Support for multiple users with personalized profiles and detailed fatigue history tracking.",
    },
  ]

  return (
    <div className="about-page gradient-bg min-h-screen">
      <Header showNavigation={false} />

      <main className="container py-12">
        <div className="about-content max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="hero-section text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">About Our Fatigue Detection System</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Our cutting-edge fatigue detection and alert system uses advanced AI and computer vision technology to
              monitor driver alertness in real-time, helping prevent accidents caused by drowsiness and fatigue.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="mission-card card mb-12 border-blue-200 bg-blue-50">
            <div className="card-header">
              <h2 className="card-title text-2xl text-blue-900">Our Mission</h2>
            </div>
            <div className="card-content">
              <p className="text-blue-800 text-lg leading-relaxed">
                To save lives by providing an intelligent, reliable, and user-friendly system that detects fatigue and
                drowsiness before they lead to accidents. We believe that technology should serve humanity, and our
                system is designed to be a guardian angel for drivers everywhere.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="features-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card hover:shadow-lg transition-shadow">
                <div className="card-header">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3 className="card-title text-lg">{feature.title}</h3>
                </div>
                <div className="card-content">
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* How It Works */}
          <div className="how-it-works card mb-12">
            <div className="card-header">
              <h2 className="card-title text-2xl">How It Works</h2>
            </div>
            <div className="card-content">
              <div className="steps-grid grid md:grid-cols-3 gap-6">
                <div className="step text-center">
                  <div className="step-number">1</div>
                  <h3 className="step-title font-semibold mb-2">Camera Monitoring</h3>
                  <p className="text-gray-600">
                    The system uses your device's camera to continuously monitor your face and eyes.
                  </p>
                </div>
                <div className="step text-center">
                  <div className="step-number">2</div>
                  <h3 className="step-title font-semibold mb-2">AI Analysis</h3>
                  <p className="text-gray-600">
                    Advanced algorithms analyze facial features, eye movements, and blink patterns.
                  </p>
                </div>
                <div className="step text-center">
                  <div className="step-number">3</div>
                  <h3 className="step-title font-semibold mb-2">Instant Alerts</h3>
                  <p className="text-gray-600">
                    When fatigue is detected, the system immediately alerts you with audio and visual warnings.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="statistics-grid grid md:grid-cols-3 gap-6">
            <div className="stat-card card text-center border-green-200 bg-green-50">
              <div className="card-content p-6">
                <div className="stat-value text-3xl font-bold text-green-600 mb-2">99.5%</div>
                <p className="text-green-800">Detection Accuracy</p>
              </div>
            </div>
            <div className="stat-card card text-center border-blue-200 bg-blue-50">
              <div className="card-content p-6">
                <div className="stat-value text-3xl font-bold text-blue-600 mb-2">85%</div>
                <p className="text-blue-800">Accident Reduction</p>
              </div>
            </div>
            <div className="stat-card card text-center border-purple-200 bg-purple-50">
              <div className="card-content p-6">
                <div className="stat-value text-3xl font-bold text-purple-600 mb-2">24/7</div>
                <p className="text-purple-800">Continuous Monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AboutPage
