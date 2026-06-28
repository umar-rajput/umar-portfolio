import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

export default function Blogs() {
  const itemRefs = useRef([]);
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const key = entry.target.getAttribute("data-key");
          if (!key) return;
          setVisible((prev) => ({ ...prev, [key]: entry.isIntersecting }));
        });
      },
      { threshold: 0.15 },
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const posts = [
    {
      title: "Memoization in React: When It Helps (And When It Hurts)",
      summary:
        "A practical guide to when memoization actually improves performance and when it just adds complexity.",
      slug: "blog1",
    },
    {
      title: "Frontend Optimization Playbook: Measurable Wins",
      summary:
        "A focused checklist of tactics to improve LCP, INP, and overall UX with measurable impact.",
      slug: "blog2",
    },
    {
       title: "React Rendering Performance: Understanding Re-renders",
       summary:
         "Learn how unnecessary renders happen in React and practical techniques to improve component performance.",
       slug: "blog3",
    },
    {
      title: "FlatList Mastery: Rendering Large Lists Smoothly",
      summary:
        "Virtualization tips, key extraction, and layout optimization for fast, memory-friendly lists.",
      slug: "blog4",
    },
    {
      title: "Frontend Architecture: Building Scalable Component Systems",
      summary:
        "Practical patterns for organizing components, managing shared logic, and keeping frontend projects maintainable as they grow.",
      slug: "blog5",
    },
    {
      title: "Building Scalable Forms in Modern Frontend Applications",
      summary:
        "Practical approaches for handling complex forms, validation, user experience, and maintainable form logic.",
      slug: "blog6",
    },
    {
      title: "Building Fast Search Experiences in Web Applications",
      summary:
        "Practical techniques for implementing efficient search, filtering, debouncing, and handling large datasets.",
      slug: "blog7",
    },
    {
      title: "Database Integration Patterns for Modern Web Applications",
      summary:
        "Practical approaches for connecting frontend applications with databases, APIs, and scalable data management workflows.",
      slug: "blog8",
    },
    {
      title: "Building Reusable UI Components for Scalable Frontend Apps",
      summary:
        "Practical approaches for creating maintainable components, improving consistency, and speeding up frontend development.",
      slug: "blog9",
    },
    {
      title: "Handling Authentication in Modern Web Applications",
      summary:
        "Practical patterns for managing user authentication, protected routes, sessions, and secure frontend workflows.",
      slug: "blog10",
    }
  ];

  return (
    <main className="min-h-screen pt-32 pb-10 animate-pageFade">
      <div className="max-w-5xl mx-auto px-6">
        <div className="space-y-6">
          {posts.map((p, index) => (
            <Link
              key={p.slug}
              to={`/blog/${p.slug}`}
              data-key={p.slug}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={`flex items-start justify-between gap-6 p-6 rounded-xl bg-neutral-950 border border-neutral-800 hover:bg-neutral-900 transition-[transform,opacity] duration-600 ease-out origin-center ${
                visible[p.slug]
                  ? "opacity-100 scale-x-100"
                  : "opacity-0 scale-x-[0.9]"
              }`}
            >
              <div>
                <h3 className="text-lg font-medium">{p.title}</h3>
                <p className="text-sm text-neutral-400 mt-2 line-clamp-2">
                  {p.summary}
                </p>
              </div>
              <svg
                className="w-5 h-5 text-neutral-500 self-center"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M9 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
