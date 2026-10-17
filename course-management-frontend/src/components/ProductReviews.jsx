import React, { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  FaChevronDown,
  FaChevronUp,
  FaStar,
  FaThumbsUp,
  FaRegStar,
  FaQuestionCircle,
} from "react-icons/fa";
import { API } from "../api";

const POLL_MS = 3000;

const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

const StarRow = ({ value = 0, onChange, size = "text-lg" }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        onClick={() => onChange?.(star)}
        className={`${size} transition ${star <= value ? "text-yellow-400" : "text-gray-300"}`}
        aria-label={`${star} star`}
      >
        {star <= value ? <FaStar /> : <FaRegStar />}
      </button>
    ))}
  </div>
);

const ProductReviews = ({ product }) => {
  const [showReviews, setShowReviews] = useState(true);
  const [showQuestions, setShowQuestions] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [backendReady, setBackendReady] = useState(true);
  const [questionText, setQuestionText] = useState("");
  const [questionSubmitting, setQuestionSubmitting] = useState(false);
  const [helpfulBusy, setHelpfulBusy] = useState(null);

  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");

  const productId = String(product?.productId || product?.id || "");
  const user = getCurrentUser();

  const loadData = async (silent = false) => {
    if (!productId) return;
    if (!silent) setLoading(true);

    try {
      const [reviewResult, questionResult] = await Promise.allSettled([
        API.get("/reviews"),
        API.get("/questions"),
      ]);

      const reviewData =
        reviewResult.status === "fulfilled" &&
        Array.isArray(reviewResult.value.data)
          ? reviewResult.value.data
          : [];
      const questionData =
        questionResult.status === "fulfilled" &&
        Array.isArray(questionResult.value.data)
          ? questionResult.value.data
          : [];

      // Customer side shows approved reviews only.
      const productReviews = reviewData
        .filter((item) => String(item.productId) === productId)
        .filter((item) => !item.status || item.status === "approved")
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime(),
        );

      const productQuestions = questionData
        .filter((item) => String(item.productId) === productId)
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime(),
        );

      setReviews(productReviews);
      setQuestions(productQuestions);
      setBackendReady(
        reviewResult.status === "fulfilled" &&
          questionResult.status === "fulfilled",
      );
    } catch (error) {
      console.error("Community data error:", error);
      setBackendReady(false);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    loadData();

    const refresh = () => loadData(true);
    window.addEventListener("reviewsUpdated", refresh);
    window.addEventListener("questionsUpdated", refresh);

    const timer = setInterval(() => loadData(true), POLL_MS);
    return () => {
      clearInterval(timer);
      window.removeEventListener("reviewsUpdated", refresh);
      window.removeEventListener("questionsUpdated", refresh);
    };
  }, [productId]);

  const stats = useMemo(() => {
    const baseCount = Math.max(0, Number(product?.c_reviews || 0));
    const baseRating = Number(product?.c_rating || 0);
    const actualCount = reviews.length;
    const actualTotal = reviews.reduce(
      (sum, review) => sum + Number(review.rating || 0),
      0,
    );

    const totalCount = baseCount + actualCount;
    const weightedTotal = baseRating * baseCount + actualTotal;
    const average = totalCount ? weightedTotal / totalCount : 0;

    const breakdown = [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: reviews.filter((review) => Number(review.rating) === star).length,
    }));

    const categoryAverage = (field) => {
      const values = reviews
        .map((review) => Number(review[field] || review.rating || 0))
        .filter(Boolean);
      return values.length
        ? values.reduce((sum, value) => sum + value, 0) / values.length
        : baseRating;
    };

    return {
      average: Number(average.toFixed(1)),
      totalCount,
      actualCount,
      breakdown,
      design: Number(categoryAverage("design").toFixed(1)),
      value: Number(categoryAverage("value").toFixed(1)),
      quality: Number(categoryAverage("quality").toFixed(1)),
      durability: Number(categoryAverage("durability").toFixed(1)),
    };
  }, [product, reviews]);

  const ratingLabel =
    stats.average >= 4.5
      ? "Very Good"
      : stats.average >= 4
        ? "Good"
        : stats.average >= 3
          ? "Average"
          : stats.average > 0
            ? "Needs improvement"
            : "No ratings yet";

  const submitQuestion = async (event) => {
    event.preventDefault();
    const text = questionText.trim();

    if (!text) {
      toast.error("Please enter your question");
      return;
    }

    if (!user) {
      toast.error("Please login before asking a question");
      return;
    }

    if (!productId) return;

    try {
      setQuestionSubmitting(true);

      const response = await API.post("/questions", {
        id: Date.now().toString(),
        productId,
        userId: user.id || null,
        userName: user.username || user.name || user.email || "Customer",
        question: text,
        answer: "",
        answeredBy: "",
        status: "pending",
        createdAt: new Date().toISOString(),
        answeredAt: null,
      });

      setQuestions((current) => [response.data, ...current]);
      setQuestionText("");
      window.dispatchEvent(new Event("questionsUpdated"));
      toast.success("Question sent to the seller");
    } catch (error) {
      console.error("Question submit error:", error);
      if (error?.response?.status === 404) {
        toast.error('Add "questions": [] to db.json and restart JSON Server');
      } else {
        toast.error("Unable to submit your question");
      }
    } finally {
      setQuestionSubmitting(false);
    }
  };

  const submitReview = async (event) => {
    event.preventDefault();

    if (!user) {
      toast.error("Please login before writing a review");
      return;
    }

    if (!reviewComment.trim()) {
      toast.error("Please write your review");
      return;
    }

    try {
      setReviewSubmitting(true);

      const existing = reviews.find(
        (item) => String(item.userId) === String(user.id),
      );

      if (existing) {
        toast.error("You have already reviewed this product");
        return;
      }

      const response = await API.post("/reviews", {
        id: Date.now().toString(),
        productId,
        userId: user.id || null,
        userName: user.username || user.name || user.email || "Customer",
        rating: Number(reviewRating),
        design: Number(reviewRating),
        value: Number(reviewRating),
        quality: Number(reviewRating),
        durability: Number(reviewRating),
        title: reviewTitle.trim() || "Customer review",
        comment: reviewComment.trim(),
        verifiedBuyer: false,
        status: "pending",
        helpfulCount: 0,
        helpfulBy: [],
        adminReply: "",
        createdAt: new Date().toISOString(),
      });

      setReviewTitle("");
      setReviewComment("");
      setReviewRating(5);
      setReviewOpen(false);
      window.dispatchEvent(new Event("reviewsUpdated"));
      toast.success("Review submitted for admin approval");
      // Do not show pending review publicly.
      if (response.data?.status === "approved") {
        setReviews((current) => [response.data, ...current]);
      }
    } catch (error) {
      console.error("Review submit error:", error);
      if (error?.response?.status === 404) {
        toast.error('Add "reviews": [] to db.json and restart JSON Server');
      } else {
        toast.error("Unable to submit your review");
      }
    } finally {
      setReviewSubmitting(false);
    }
  };

  const markHelpful = async (review) => {
    if (!user) {
      toast.error("Please login to vote");
      return;
    }

    const currentVotes = Array.isArray(review.helpfulBy)
      ? review.helpfulBy.map(String)
      : [];
    const userId = String(user.id);

    if (currentVotes.includes(userId)) {
      toast("You already marked this review helpful");
      return;
    }

    try {
      setHelpfulBusy(review.id);
      await API.patch(`/reviews/${review.id}`, {
        helpfulCount: Number(review.helpfulCount || 0) + 1,
        helpfulBy: [...currentVotes, userId],
      });
      setReviews((current) =>
        current.map((item) =>
          item.id === review.id
            ? {
                ...item,
                helpfulCount: Number(item.helpfulCount || 0) + 1,
                helpfulBy: [...currentVotes, userId],
              }
            : item,
        ),
      );
    } catch (error) {
      console.error("Helpful vote error:", error);
      toast.error("Unable to update helpful vote");
    } finally {
      setHelpfulBusy(null);
    }
  };

  if (!product) return null;

  return (
    <div className="space-y-5 mt-5">
      <section className="bg-white dark:bg-[#172033] rounded-2xl border border-gray-200 dark:border-[#33476b] overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setShowReviews((value) => !value)}
          className="w-full px-5 py-5 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-[#1b2940] transition"
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              Ratings and reviews
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Real customer feedback for this product
            </p>
          </div>
          <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
            {showReviews ? <FaChevronUp /> : <FaChevronDown />}
          </span>
        </button>

        {showReviews && (
          <div className="px-5 pb-6">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 pt-2">
              <div className="rounded-2xl bg-gray-50 dark:bg-[#111827] border border-gray-100 dark:border-[#263653] p-5">
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">
                    {stats.average.toFixed(1)}
                  </span>
                  <span className="text-green-600 text-2xl">★</span>
                  <span className="px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-semibold">
                    {ratingLabel}
                  </span>
                </div>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Based on {stats.totalCount.toLocaleString("en-IN")} ratings
                </p>

                <div className="mt-5 space-y-2">
                  {stats.breakdown.map((item) => {
                    const percent = stats.actualCount
                      ? Math.round((item.count / stats.actualCount) * 100)
                      : 0;
                    return (
                      <div
                        key={item.star}
                        className="flex items-center gap-2 text-xs"
                      >
                        <span className="w-7">{item.star}★</span>
                        <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-green-500"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="w-8 text-right text-gray-500">
                          {item.count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-2">
                  {[
                    ["Design", stats.design],
                    ["Value for Money", stats.value],
                    ["Material Quality", stats.quality],
                    ["Durability", stats.durability],
                  ].map(([label, value]) => (
                    <span
                      key={label}
                      className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm"
                    >
                      {label}{" "}
                      <strong className="ml-1">
                        {Number(value || 0).toFixed(1)} ★
                      </strong>
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                      Customer reviews
                    </h3>
                    <p className="text-sm text-gray-500">
                      {reviews.length} newly submitted reviews are currently
                      published
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setReviewOpen((value) => !value)}
                    className="px-4 py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold hover:opacity-90"
                  >
                    {reviewOpen ? "Close review form" : "Write a review"}
                  </button>
                </div>

                {reviewOpen && (
                  <form
                    onSubmit={submitReview}
                    className="mt-4 p-4 rounded-2xl border border-gray-200 dark:border-[#33476b] bg-gray-50 dark:bg-[#111827]"
                  >
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          Your rating
                        </p>
                        <StarRow
                          value={reviewRating}
                          onChange={setReviewRating}
                        />
                      </div>
                      <span className="text-sm text-gray-500">
                        Admin approval required
                      </span>
                    </div>

                    <input
                      value={reviewTitle}
                      onChange={(event) => setReviewTitle(event.target.value)}
                      placeholder="Review title"
                      className="mt-4 w-full h-11 rounded-xl border border-gray-300 dark:border-[#33476b] bg-white dark:bg-[#172033] px-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <textarea
                      value={reviewComment}
                      onChange={(event) => setReviewComment(event.target.value)}
                      placeholder="Tell other customers about your experience"
                      rows={4}
                      className="mt-3 w-full rounded-xl border border-gray-300 dark:border-[#33476b] bg-white dark:bg-[#172033] px-3 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                    <button
                      type="submit"
                      disabled={reviewSubmitting}
                      className="mt-3 px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold disabled:opacity-60"
                    >
                      {reviewSubmitting ? "Submitting..." : "Submit review"}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {loading ? (
              <div className="mt-6 p-5 rounded-2xl bg-gray-50 dark:bg-[#111827] text-sm text-gray-500">
                Loading reviews...
              </div>
            ) : reviews.length === 0 ? (
              <div className="mt-6 p-5 rounded-2xl bg-gray-50 dark:bg-[#111827] border border-gray-100 dark:border-[#263653] text-sm text-gray-500 dark:text-gray-400">
                <p className="font-medium text-gray-700 dark:text-gray-200">
                  No new customer reviews have been published yet.
                </p>
                <p className="mt-1">
                  The rating above uses the product's existing rating
                  information until new reviews are approved.
                </p>
              </div>
            ) : (
              <div className="mt-6 flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="min-w-[300px] sm:min-w-[370px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] border border-gray-100 dark:border-[#263653] p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-1 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-bold text-sm">
                            {Number(review.rating || 0).toFixed(0)} ★
                          </span>
                          {review.verifiedBuyer && (
                            <span className="text-xs font-semibold text-green-600">
                              ✓ Verified Buyer
                            </span>
                          )}
                        </div>
                        <h4 className="mt-3 font-bold text-gray-900 dark:text-white">
                          {review.title || "Customer review"}
                        </h4>
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {review.createdAt
                          ? new Date(review.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )
                          : ""}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {review.userName || "Customer"}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                      {review.comment ||
                        review.review ||
                        "Customer review for this product."}
                    </p>

                    {review.adminReply && (
                      <div className="mt-4 rounded-xl bg-white dark:bg-[#1f2e45] border border-gray-200 dark:border-[#33476b] p-3">
                        <p className="text-xs font-bold text-blue-600">
                          Seller/Admin reply
                        </p>
                        <p className="mt-1 text-sm text-gray-700 dark:text-gray-200">
                          {review.adminReply}
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={helpfulBusy === review.id}
                      onClick={() => markHelpful(review)}
                      className="mt-4 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 disabled:opacity-50"
                    >
                      <FaThumbsUp /> Helpful ({Number(review.helpfulCount || 0)}
                      )
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      <section className="bg-white dark:bg-[#172033] rounded-2xl border border-gray-200 dark:border-[#33476b] overflow-hidden shadow-sm mb-10">
        <button
          type="button"
          onClick={() => setShowQuestions((value) => !value)}
          className="w-full px-5 py-5 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-[#1b2940] transition"
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              Questions and Answers
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Ask the seller about this product
            </p>
          </div>
          <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
            {showQuestions ? <FaChevronUp /> : <FaChevronDown />}
          </span>
        </button>

        {showQuestions && (
          <div className="px-5 pb-6">
            <form
              onSubmit={submitQuestion}
              className="flex flex-col sm:flex-row gap-2"
            >
              <input
                type="text"
                value={questionText}
                onChange={(event) => setQuestionText(event.target.value)}
                placeholder="Ask a question about this product..."
                className="flex-1 h-12 rounded-xl border border-gray-300 dark:border-[#33476b] bg-white dark:bg-[#111827] px-4 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={questionSubmitting}
                className="h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold disabled:opacity-60"
              >
                {questionSubmitting ? "Sending..." : "Ask Question"}
              </button>
            </form>

            {!backendReady && (
              <p className="mt-3 text-xs text-orange-600">
                Connect the JSON Server collections <b>reviews</b> and{" "}
                <b>questions</b> to enable live customer/admin updates.
              </p>
            )}

            <div className="mt-5 space-y-4">
              {questions.length === 0 ? (
                <div className="rounded-2xl bg-gray-50 dark:bg-[#111827] p-5 text-center">
                  <FaQuestionCircle className="mx-auto text-2xl text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">
                    No questions yet. Be the first customer to ask.
                  </p>
                </div>
              ) : (
                questions.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#263653] p-5"
                  >
                    <div className="flex gap-3">
                      <div className="w-9 h-9 shrink-0 rounded-full bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center font-bold text-blue-600">
                        Q
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {item.question}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Asked by {item.userName || "Customer"}
                          {item.createdAt
                            ? ` • ${new Date(item.createdAt).toLocaleDateString("en-IN")}`
                            : ""}
                        </p>

                        {item.answer ? (
                          <div className="mt-4 flex gap-3">
                            <div className="w-9 h-9 shrink-0 rounded-full bg-green-100 dark:bg-green-500/10 flex items-center justify-center font-bold text-green-600">
                              A
                            </div>
                            <div className="rounded-xl bg-white dark:bg-[#1f2e45] border border-gray-200 dark:border-[#33476b] p-3 flex-1">
                              <p className="text-xs font-bold text-green-600">
                                Seller/Admin answer
                              </p>
                              <p className="mt-1 text-sm leading-6 text-gray-700 dark:text-gray-200">
                                {item.answer}
                              </p>
                              <p className="mt-2 text-xs text-gray-500">
                                Answered by {item.answeredBy || "Admin"}
                                {item.answeredAt
                                  ? ` • ${new Date(item.answeredAt).toLocaleDateString("en-IN")}`
                                  : ""}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <p className="mt-3 text-sm text-orange-600">
                            Waiting for the seller/admin to answer.
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductReviews;
