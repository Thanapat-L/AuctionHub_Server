// src/components/pages/UserDashboard.jsx
import Header from "../common/Header";
import Footer from "../common/Footer";
import Categories from "../home/Categories";
import ComingUp from "../home/ComingUp";
import ExploreProduct from "../home/ExploreProduct";

export default function UserDashboard() {
  const sidebarItems = [
    "Upcoming products",
    "Winner history",
    "Electronics",
    "Jewelry",
    "Collectibles",
    "Event tickets",
    "Memorabilia",
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Main layout */}
      <main className="container mx-auto flex flex-1 px-6 py-8 gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 bg-white rounded-lg border p-6 h-fit">
          <nav>
            <ul className="space-y-3 text-gray-700">
              {sidebarItems.map((item, index) => (
                <li
                  key={index}
                  className={`cursor-pointer hover:text-primary transition ${
                    index === 0
                      ? "font-semibold text-primary border-l-4 border-primary pl-2"
                      : ""
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main dashboard content */}
        <section className="flex-1 bg-white rounded-lg border p-8 shadow-sm">
          <h1 className="text-3xl font-bold mb-8 text-gray-800">
            User Dashboard
          </h1>

          {/* Categories */}
          <div className="mb-16">
            <Categories />
          </div>

          {/* Upcoming Products */}
          <div className="mb-16">
            <ComingUp />
          </div>

          {/* Explore Product List */}
          <div className="mb-16">
            <ExploreProduct />
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
