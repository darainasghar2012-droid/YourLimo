"use client";

import { useEffect, useState } from "react";

const googleReviewUrl = "https://g.page/r/CVnPe0oPZQrOECE/review";

const featuredReviews = [
  {
    id: "featured-1",
    name: "Michael R.",
    rating: 5,
    role: "Corporate Executive, Toronto",
    text: "The Escalade was immaculate and the driver was on time to the minute. This is now my go-to for every client pickup.",
  },
  {
    id: "featured-2",
    name: "Sarah & James L.",
    rating: 5,
    role: "Wedding Clients, Niagara-on-the-Lake",
    text: "The Navigator made our wedding day feel even more special. Professional, punctual, and genuinely kind service.",
  },
  {
    id: "featured-3",
    name: "David K.",
    rating: 5,
    role: "Frequent Traveler, Niagara Region",
    text: "I use Niagara Black Limo for every airport transfer now. They track my flight and are always waiting when I land.",
  },
  {
    id: "featured-4",
    name: "Patricia M.",
    rating: 5,
    role: "Corporate Client, Hamilton",
    text: "Booked for an executive retreat and the whole experience was seamless from booking to drop-off.",
  },
];

export default function Testimonials() {
  const [reviews, setReviews] = useState(featuredReviews);
  const [activeId, setActiveId] = useState(featuredReviews[0].id);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewSending, setReviewSending] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewLoadError, setReviewLoadError] = useState(false);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    let active = true;

    fetch("/api/reviews", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Reviews are unavailable.");
        return data;
      })
      .then((publishedReviews) => {
        if (!active) return;
        const normalizedReviews = publishedReviews.map((review) => ({
          ...review,
          text: review.review,
          role: "",
        }));
        setReviews((current) => {
          const existingIds = new Set(current.map((review) => review.id));
          return [
            ...normalizedReviews.filter((review) => !existingIds.has(review.id)),
            ...current,
          ];
        });
        if (normalizedReviews[0]) setActiveId(normalizedReviews[0].id);
      })
      .catch((error) => {
        console.error("Published reviews could not be loaded:", error);
        if (active) setReviewLoadError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleReviews = reviews.slice(0, 4);
  const activeReview = reviews.find((review) => review.id === activeId) || reviews[0];

  async function handleReviewSubmit(event) {
    event.preventDefault();
    if (!rating) {
      setReviewError("Please select a star rating.");
      return;
    }

    setReviewSending(true);
    setReviewError("");
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          rating,
          review: formData.get("review"),
          website: formData.get("website"),
        }),
      });
      const publishedReview = await response.json();
      if (!response.ok) {
        throw new Error(publishedReview.error || "We couldn't publish your review.");
      }

      const displayedReview = {
        ...publishedReview,
        text: publishedReview.review,
        role: "",
      };
      setReviews((current) => [
        displayedReview,
        ...current.filter((review) => review.id !== displayedReview.id),
      ]);
      setActiveId(displayedReview.id);
      setReviewSubmitted(true);
    } catch (error) {
      console.error("Review publishing failed:", error);
      setReviewError(error.message || "We couldn't publish your review. Please try again.");
    } finally {
      setReviewSending(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {visibleReviews.map((review) => (
          <button
            key={review.id}
            onClick={() => setActiveId(review.id)}
            aria-pressed={review.id === activeId}
            className={`luxury-card text-left border rounded-lg p-5 transition-colors duration-300 ${
              review.id === activeId
                ? "border-gold bg-gold/5"
                : "border-border hover:border-gold/40"
            }`}
          >
            <p className="text-gold text-sm mb-2" aria-label={`${review.rating} out of 5 stars`}>
              {"★".repeat(review.rating)}
            </p>
            <p className="text-gray-400 text-xs line-clamp-3 mb-3">{review.text}</p>
            <p className="text-white text-sm font-medium">{review.name}</p>
          </button>
        ))}
      </div>

      {/* Featured expanded view */}
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xl md:text-2xl italic text-gray-200 mb-4 leading-relaxed">
          &ldquo;{activeReview.text}&rdquo;
        </p>
        <p className="text-gold">{activeReview.name}</p>
        {activeReview.role && (
          <p className="text-gray-300 text-sm">{activeReview.role}</p>
        )}
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {visibleReviews.map((review) => (
          <button
            key={review.id}
            onClick={() => setActiveId(review.id)}
            type="button"
            aria-label={`Show review by ${review.name}`}
            aria-pressed={review.id === activeId}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              review.id === activeId ? "w-8 bg-gold" : "w-1.5 bg-gray-700"
            }`}
          />
        ))}
      </div>

      {reviewLoadError && (
        <p className="mt-6 text-center text-gray-300 text-sm" role="status">
          We couldn&apos;t load community reviews right now. Please try again later.
        </p>
      )}

      <div className="mt-12 border-t border-border pt-8">
        {reviewSubmitted ? (
          <div className="mx-auto max-w-xl text-center" role="status">
            <h3 className="text-xl text-gold mb-2">Thank you for sharing your experience.</h3>
            <p className="text-gray-400 text-sm">
              Your review is now published and visible on the website.
            </p>
            <p className="text-gray-400 text-sm mt-2 mb-4">
              Want to share it on Google too? Google will ask you to submit it there.
            </p>
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-gold bg-gold text-black px-6 py-3 rounded-full uppercase tracking-widest text-xs hover:bg-gold-light transition-colors"
            >
              Continue to Google Reviews
            </a>
          </div>
        ) : (
          <div className="mx-auto max-w-xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <h3 className="text-xl text-foreground">Share your experience</h3>
                <p className="text-gray-300 text-sm">Your review will appear on the website after you submit it.</p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => setReviewOpen((open) => !open)}
                  aria-expanded={reviewOpen}
                  className="border border-gold bg-gold text-black px-6 py-3 rounded-full uppercase tracking-widest text-xs hover:bg-gold-light transition-colors"
                >
                  {reviewOpen ? "Close form" : "Write a review"}
                </button>
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-gold text-gold px-6 py-3 rounded-full uppercase tracking-widest text-xs hover:bg-card transition-colors"
                >
                  Review us on Google
                </a>
              </div>
            </div>

            {reviewOpen && (
              <form onSubmit={handleReviewSubmit} className="luxury-form mt-6 border rounded-xl p-6 text-left">
                <fieldset className="mb-5">
                  <legend className="text-sm font-semibold mb-2">Your rating</legend>
                  <div className="flex gap-2" aria-label="Choose a rating from 1 to 5 stars">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`${value} ${value === 1 ? "star" : "stars"}`}
                        aria-pressed={rating === value}
                        className={`text-2xl transition-colors ${value <= rating ? "text-gold" : "text-gray-500"}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="block text-sm font-semibold mb-1" htmlFor="review-name">Name (optional)</label>
                <input
                  id="review-name"
                  name="name"
                  autoComplete="name"
                  className="w-full bg-card border border-border rounded-md px-4 py-3 mb-4 focus:border-gold outline-none"
                />

                <label className="sr-only" htmlFor="review-website">Leave this field empty</label>
                <input
                  id="review-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <label className="block text-sm font-semibold mb-1" htmlFor="review-text">Your review</label>
                <textarea
                  id="review-text"
                  name="review"
                  required
                  minLength={10}
                  maxLength={1500}
                  rows={4}
                  className="w-full bg-card border border-border rounded-md px-4 py-3 mb-4 focus:border-gold outline-none"
                />

                {reviewError && (
                  <p className="text-gray-300 text-sm mb-4 border-l-2 border-gold pl-3" role="alert">
                    {reviewError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={reviewSending}
                  className="border border-gold bg-gold text-black px-6 py-3 rounded-full uppercase tracking-widest text-xs hover:bg-gold-light disabled:opacity-60 transition-colors"
                >
                  {reviewSending ? "Publishing..." : "Publish review"}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}