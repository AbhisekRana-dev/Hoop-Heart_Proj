import React, { useEffect, useMemo, useState } from "react";

import toast from "react-hot-toast";

import {
  FaCheck,
  FaTimes,
  FaReply,
  FaQuestionCircle,
  FaTrash,
  FaSync,
} from "react-icons/fa";

import { API } from "../api";

const AdminReviews = ({ productId = null }) => {
  const [reviews, setReviews] = useState([]);

  const [questions, setQuestions] = useState([]);

  const [products, setProducts] = useState([]);

  const [activeTab, setActiveTab] = useState("reviews");

  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);

  const [replyId, setReplyId] = useState(null);

  const [replyText, setReplyText] = useState("");

  const [answerId, setAnswerId] = useState(null);

  const [answerText, setAnswerText] = useState("");

  const [busyId, setBusyId] = useState(null);

  // ============================================================
  // LOAD DATA
  // ============================================================

  const loadData = async (showLoader = false) => {
    try {
      if (showLoader) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const [reviewsResult, questionsResult, productsResult] =
        await Promise.all([
          API.get("/reviews"),
          API.get("/questions"),
          API.get("/course"),
        ]);

      setReviews(Array.isArray(reviewsResult.data) ? reviewsResult.data : []);

      setQuestions(
        Array.isArray(questionsResult.data) ? questionsResult.data : [],
      );

      setProducts(
        Array.isArray(productsResult.data) ? productsResult.data : [],
      );
    } catch (error) {
      console.error("Admin review loading error:", error);

      if (error?.response?.status === 404) {
        toast.error('Add "reviews": [] and "questions": [] to db.json');
      } else {
        toast.error("Unable to load reviews and questions");
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // ============================================================
  // REAL-TIME REFRESH
  // ============================================================

  useEffect(() => {
    loadData();

    const refresh = () => {
      loadData(true);
    };

    window.addEventListener("reviewsUpdated", refresh);

    window.addEventListener("questionsUpdated", refresh);

    const timer = setInterval(() => loadData(true), 3000);

    return () => {
      clearInterval(timer);

      window.removeEventListener("reviewsUpdated", refresh);

      window.removeEventListener("questionsUpdated", refresh);
    };
  }, []);

  // ============================================================
  // FILTER
  // ============================================================

  const filteredReviews = useMemo(() => {
    if (!productId) {
      return reviews;
    }

    return reviews.filter(
      (item) => String(item.productId) === String(productId),
    );
  }, [reviews, productId]);

  const filteredQuestions = useMemo(() => {
    if (!productId) {
      return questions;
    }

    return questions.filter(
      (item) => String(item.productId) === String(productId),
    );
  }, [questions, productId]);

  // ============================================================
  // COUNTS
  // ============================================================

  const pendingReviews = filteredReviews.filter(
    (item) => item.status === "pending",
  );

  const approvedReviews = filteredReviews.filter(
    (item) => item.status === "approved" || !item.status,
  );

  const rejectedReviews = filteredReviews.filter(
    (item) => item.status === "rejected",
  );

  const unansweredQuestions = filteredQuestions.filter((item) => !item.answer);

  const answeredQuestions = filteredQuestions.filter((item) =>
    Boolean(item.answer),
  );

  // ============================================================
  // PRODUCT NAME
  // ============================================================

  const getProductName = (id) => {
    const product = products.find((item) => String(item.id) === String(id));

    return product?.c_name || `Product #${id}`;
  };

  // ============================================================
  // SYNC PRODUCT RATING
  // ============================================================

  const syncProductRating = async (id, currentReviews) => {
    try {
      const approved = currentReviews.filter(
        (item) =>
          String(item.productId) === String(id) &&
          (item.status === "approved" || !item.status),
      );

      // If there are no user reviews,
      // don't overwrite the existing
      // product rating.
      if (!approved.length) {
        return;
      }

      const total = approved.reduce(
        (sum, item) => sum + Number(item.rating || 0),
        0,
      );

      const average = total / approved.length;

      await API.patch(`/course/${id}`, {
        c_rating: Number(average.toFixed(1)),
        c_reviews: approved.length,
      });

      // Update local product list
      setProducts((current) =>
        current.map((product) =>
          String(product.id) === String(id)
            ? {
                ...product,
                c_rating: Number(average.toFixed(1)),
                c_reviews: approved.length,
              }
            : product,
        ),
      );
    } catch (error) {
      console.error("Rating sync error:", error);
    }
  };

  // ============================================================
  // APPROVE REVIEW
  // ============================================================

  const approveReview = async (review) => {
    try {
      setBusyId(review.id);

      const result = await API.patch(`/reviews/${review.id}`, {
        status: "approved",
        approvedAt: new Date().toISOString(),
        rejectedAt: null,
      });

      const next = reviews.map((item) =>
        item.id === review.id ? result.data : item,
      );

      setReviews(next);

      await syncProductRating(review.productId, next);

      window.dispatchEvent(new Event("reviewsUpdated"));

      toast.success("Review approved");
    } catch (error) {
      console.error("Approve review error:", error);

      toast.error("Unable to approve review");
    } finally {
      setBusyId(null);
    }
  };

  // ============================================================
  // REJECT REVIEW
  // ============================================================

  const rejectReview = async (review) => {
    try {
      setBusyId(review.id);

      const result = await API.patch(`/reviews/${review.id}`, {
        status: "rejected",
        rejectedAt: new Date().toISOString(),
      });

      setReviews((current) =>
        current.map((item) => (item.id === review.id ? result.data : item)),
      );

      window.dispatchEvent(new Event("reviewsUpdated"));

      toast.success("Review rejected");
    } catch (error) {
      console.error("Reject review error:", error);

      toast.error("Unable to reject review");
    } finally {
      setBusyId(null);
    }
  };

  // ============================================================
  // ADMIN REPLY
  // ============================================================

  const saveReply = async (review) => {
    if (!replyText.trim()) {
      toast.error("Please enter a reply");
      return;
    }

    try {
      setBusyId(review.id);

      const result = await API.patch(`/reviews/${review.id}`, {
        adminReply: replyText.trim(),

        repliedBy: "Admin",

        repliedAt: new Date().toISOString(),
      });

      setReviews((current) =>
        current.map((item) => (item.id === review.id ? result.data : item)),
      );

      setReplyId(null);
      setReplyText("");

      window.dispatchEvent(new Event("reviewsUpdated"));

      toast.success("Reply published");
    } catch (error) {
      console.error("Reply error:", error);

      toast.error("Unable to publish reply");
    } finally {
      setBusyId(null);
    }
  };

  // ============================================================
  // ANSWER QUESTION
  // ============================================================

  const saveAnswer = async (question) => {
    if (!answerText.trim()) {
      toast.error("Please enter an answer");
      return;
    }

    try {
      setBusyId(question.id);

      const result = await API.patch(`/questions/${question.id}`, {
        answer: answerText.trim(),

        answeredBy: "Admin",

        answeredAt: new Date().toISOString(),

        status: "answered",
      });

      setQuestions((current) =>
        current.map((item) => (item.id === question.id ? result.data : item)),
      );

      setAnswerId(null);
      setAnswerText("");

      window.dispatchEvent(new Event("questionsUpdated"));

      toast.success("Answer published");
    } catch (error) {
      console.error("Answer error:", error);

      toast.error("Unable to publish answer");
    } finally {
      setBusyId(null);
    }
  };

  // ============================================================
  // DELETE REVIEW
  // ============================================================

  const deleteReview = async (review) => {
    if (!window.confirm("Delete this review permanently?")) {
      return;
    }

    try {
      setBusyId(review.id);

      await API.delete(`/reviews/${review.id}`);

      const next = reviews.filter((item) => item.id !== review.id);

      setReviews(next);

      await syncProductRating(review.productId, next);

      window.dispatchEvent(new Event("reviewsUpdated"));

      toast.success("Review deleted");
    } catch (error) {
      console.error("Delete review error:", error);

      toast.error("Unable to delete review");
    } finally {
      setBusyId(null);
    }
  };

  // ============================================================
  // DELETE QUESTION
  // ============================================================

  const deleteQuestion = async (question) => {
    if (!window.confirm("Delete this question permanently?")) {
      return;
    }

    try {
      setBusyId(question.id);

      await API.delete(`/questions/${question.id}`);

      setQuestions((current) =>
        current.filter((item) => item.id !== question.id),
      );

      window.dispatchEvent(new Event("questionsUpdated"));

      toast.success("Question deleted");
    } catch (error) {
      console.error("Delete question error:", error);

      toast.error("Unable to delete question");
    } finally {
      setBusyId(null);
    }
  };

  // ============================================================
  // UI
  // ============================================================

  return (
    <div
      className="
        min-h-screen
        bg-gray-50
        dark:bg-[#0f172a]
        p-5 sm:p-8
      "
    >
      <div className="max-w-6xl mx-auto">
        {/* PAGE HEADER */}

        <div
          className="
            mb-6
            flex flex-wrap
            items-center
            justify-between
            gap-3
          "
        >
          <div>
            <h1
              className="
                text-3xl
                font-bold
                text-gray-900
                dark:text-white
              "
            >
              Reviews & Questions
            </h1>

            <p
              className="
                mt-1
                text-gray-500
                dark:text-gray-400
              "
            >
              Manage customer reviews and answer product questions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => loadData(true)}
            disabled={refreshing}
            className="
              inline-flex
              items-center
              gap-2
              px-4 py-2.5
              rounded-xl
              bg-blue-600
              hover:bg-blue-700
              text-white
              font-semibold
              disabled:opacity-60
            "
          >
            <FaSync className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* STAT CARDS */}

        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-4
            gap-3
            mb-6
          "
        >
          <div
            className="
              bg-white
              dark:bg-[#172033]
              rounded-2xl
              p-4
              border
              dark:border-[#33476b]
            "
          >
            <p className="text-sm text-gray-500">Pending reviews</p>

            <p className="text-2xl font-bold mt-1 dark:text-white">
              {pendingReviews.length}
            </p>
          </div>

          <div
            className="
              bg-white
              dark:bg-[#172033]
              rounded-2xl
              p-4
              border
              dark:border-[#33476b]
            "
          >
            <p className="text-sm text-gray-500">Published</p>

            <p className="text-2xl font-bold mt-1 dark:text-white">
              {approvedReviews.length}
            </p>
          </div>

          <div
            className="
              bg-white
              dark:bg-[#172033]
              rounded-2xl
              p-4
              border
              dark:border-[#33476b]
            "
          >
            <p className="text-sm text-gray-500">Questions</p>

            <p className="text-2xl font-bold mt-1 dark:text-white">
              {unansweredQuestions.length}
            </p>
          </div>

          <div
            className="
              bg-white
              dark:bg-[#172033]
              rounded-2xl
              p-4
              border
              dark:border-[#33476b]
            "
          >
            <p className="text-sm text-gray-500">Answered</p>

            <p className="text-2xl font-bold mt-1 dark:text-white">
              {answeredQuestions.length}
            </p>
          </div>
        </div>

        {/* MAIN CARD */}

        <div
          className="
            bg-white
            dark:bg-[#172033]
            rounded-2xl
            border
            border-gray-200
            dark:border-[#33476b]
            overflow-hidden
          "
        >
          {/* TABS */}

          <div
            className="
              flex
              overflow-x-auto
              border-b
              dark:border-[#33476b]
            "
          >
            {[
              ["reviews", `Pending Reviews (${pendingReviews.length})`],
              ["published", `Published (${approvedReviews.length})`],
              ["rejected", `Rejected (${rejectedReviews.length})`],
              ["questions", `Questions (${unansweredQuestions.length})`],
              ["answered", `Answered (${answeredQuestions.length})`],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`
                    px-5 py-4
                    whitespace-nowrap
                    font-semibold
                    border-b-2
                    ${
                      activeTab === key
                        ? "text-blue-600 border-blue-600"
                        : "text-gray-500 border-transparent"
                    }
                  `}
              >
                {label}
              </button>
            ))}
          </div>

          {/* CONTENT */}

          <div className="p-5">
            {loading ? (
              <div className="py-16 text-center">
                <div
                  className="
                    mx-auto
                    h-10 w-10
                    rounded-full
                    border-4
                    border-blue-600
                    border-t-transparent
                    animate-spin
                  "
                />

                <p className="mt-3 text-gray-500">
                  Loading reviews and questions...
                </p>
              </div>
            ) : (
              <>
                {/* ==================================================
                    REVIEWS
                =================================================== */}

                {(activeTab === "reviews" ||
                  activeTab === "published" ||
                  activeTab === "rejected") && (
                  <div className="space-y-4">
                    {(activeTab === "reviews"
                      ? pendingReviews
                      : activeTab === "published"
                        ? approvedReviews
                        : rejectedReviews
                    ).map((review) => (
                      <article
                        key={review.id}
                        className="
                            rounded-2xl
                            border
                            border-gray-200
                            dark:border-[#33476b]
                            p-5
                            bg-white
                            dark:bg-[#111827]
                          "
                      >
                        {/* TOP */}

                        <div
                          className="
                              flex
                              flex-wrap
                              justify-between
                              gap-3
                            "
                        >
                          <div>
                            <p className="text-sm text-gray-500">
                              {getProductName(review.productId)}
                            </p>

                            <h3
                              className="
                                  mt-1
                                  text-lg
                                  font-bold
                                  text-gray-900
                                  dark:text-white
                                "
                            >
                              {review.title || "Customer review"}
                            </h3>

                            <p className="mt-1 text-sm dark:text-gray-300">
                              By {review.userName || "Customer"}
                            </p>

                            {review.createdAt && (
                              <p className="mt-1 text-xs text-gray-500">
                                {new Date(review.createdAt).toLocaleString(
                                  "en-IN",
                                )}
                              </p>
                            )}
                          </div>

                          <span
                            className="
                                h-fit
                                px-3 py-1
                                rounded-lg
                                bg-green-50
                                text-green-700
                                font-bold
                              "
                          >
                            {Number(review.rating || 0)} ★
                          </span>
                        </div>

                        {/* COMMENT */}

                        <p
                          className="
                              mt-4
                              text-gray-700
                              dark:text-gray-300
                              leading-6
                            "
                        >
                          {review.comment}
                        </p>

                        {/* CATEGORY */}

                        <div className="mt-4 flex flex-wrap gap-2">
                          {[
                            ["Design", review.design],
                            ["Value", review.value],
                            ["Quality", review.quality],
                            ["Durability", review.durability],
                          ].map(([label, value]) => (
                            <span
                              key={label}
                              className="
                                    px-3 py-1
                                    rounded-lg
                                    bg-gray-100
                                    dark:bg-[#263653]
                                    text-xs
                                    font-semibold
                                    dark:text-gray-200
                                  "
                            >
                              {label}:{" "}
                              {Number(value || review.rating || 0).toFixed(1)} ★
                            </span>
                          ))}
                        </div>

                        {/* ADMIN REPLY */}

                        {review.adminReply && (
                          <div
                            className="
                                mt-4
                                rounded-xl
                                bg-blue-50
                                dark:bg-blue-500/10
                                p-4
                              "
                          >
                            <p className="text-xs font-bold text-blue-600">
                              Admin reply
                            </p>

                            <p className="mt-1 text-sm dark:text-gray-200">
                              {review.adminReply}
                            </p>
                          </div>
                        )}

                        {/* REPLY FORM */}

                        {replyId === review.id && (
                          <div className="mt-4">
                            <textarea
                              rows={3}
                              value={replyText}
                              onChange={(event) =>
                                setReplyText(event.target.value)
                              }
                              placeholder="Write a reply to the customer..."
                              className="
                                  w-full
                                  rounded-xl
                                  border
                                  border-gray-300
                                  dark:border-[#33476b]
                                  bg-white
                                  dark:bg-[#172033]
                                  text-gray-900
                                  dark:text-white
                                  p-3
                                  outline-none
                                  focus:ring-2
                                  focus:ring-blue-500
                                "
                            />

                            <div className="mt-2 flex gap-2">
                              <button
                                type="button"
                                disabled={busyId === review.id}
                                onClick={() => saveReply(review)}
                                className="
                                    px-4 py-2
                                    rounded-xl
                                    bg-blue-600
                                    text-white
                                    font-semibold
                                  "
                              >
                                Publish reply
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setReplyId(null);
                                  setReplyText("");
                                }}
                                className="
                                    px-4 py-2
                                    rounded-xl
                                    border
                                    dark:border-[#33476b]
                                    dark:text-white
                                  "
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}

                        {/* ACTIONS */}

                        <div
                          className="
                              mt-5
                              flex
                              flex-wrap
                              gap-2
                            "
                        >
                          {activeTab === "reviews" && (
                            <>
                              <button
                                type="button"
                                disabled={busyId === review.id}
                                onClick={() => approveReview(review)}
                                className="
                                    px-4 py-2
                                    rounded-xl
                                    bg-green-600
                                    text-white
                                    font-semibold
                                    flex items-center
                                    gap-2
                                  "
                              >
                                <FaCheck />
                                Approve
                              </button>

                              <button
                                type="button"
                                disabled={busyId === review.id}
                                onClick={() => rejectReview(review)}
                                className="
                                    px-4 py-2
                                    rounded-xl
                                    bg-red-600
                                    text-white
                                    font-semibold
                                    flex items-center
                                    gap-2
                                  "
                              >
                                <FaTimes />
                                Reject
                              </button>
                            </>
                          )}

                          {activeTab !== "rejected" && (
                            <button
                              type="button"
                              onClick={() => {
                                setReplyId(review.id);

                                setReplyText(review.adminReply || "");
                              }}
                              className="
                                  px-4 py-2
                                  rounded-xl
                                  bg-blue-600
                                  text-white
                                  font-semibold
                                  flex items-center
                                  gap-2
                                "
                            >
                              <FaReply />

                              {review.adminReply ? "Edit Reply" : "Reply"}
                            </button>
                          )}

                          <button
                            type="button"
                            disabled={busyId === review.id}
                            onClick={() => deleteReview(review)}
                            className="
                                px-4 py-2
                                rounded-xl
                                border
                                border-red-200
                                text-red-600
                                font-semibold
                                flex items-center
                                gap-2
                              "
                          >
                            <FaTrash />
                            Delete
                          </button>
                        </div>
                      </article>
                    ))}

                    {((activeTab === "reviews" && !pendingReviews.length) ||
                      (activeTab === "published" && !approvedReviews.length) ||
                      (activeTab === "rejected" &&
                        !rejectedReviews.length)) && (
                      <div
                        className="
                          text-center
                          py-12
                          text-gray-500
                        "
                      >
                        No reviews in this section.
                      </div>
                    )}
                  </div>
                )}

                {/* ==================================================
                    QUESTIONS
                =================================================== */}

                {(activeTab === "questions" || activeTab === "answered") && (
                  <div className="space-y-4">
                    {(activeTab === "questions"
                      ? unansweredQuestions
                      : answeredQuestions
                    ).map((question) => (
                      <article
                        key={question.id}
                        className="
                            rounded-2xl
                            border
                            border-gray-200
                            dark:border-[#33476b]
                            p-5
                            bg-white
                            dark:bg-[#111827]
                          "
                      >
                        <p className="text-sm text-gray-500">
                          {getProductName(question.productId)}
                        </p>

                        {/* QUESTION */}

                        <div className="mt-2 flex gap-3">
                          <div
                            className="
                                w-9 h-9
                                shrink-0
                                rounded-full
                                bg-blue-100
                                flex items-center
                                justify-center
                                font-bold
                                text-blue-600
                              "
                          >
                            Q
                          </div>

                          <div className="flex-1">
                            <p
                              className="
                                  font-semibold
                                  dark:text-white
                                "
                            >
                              {question.question}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              Asked by {question.userName || "Customer"}
                            </p>
                          </div>
                        </div>

                        {/* CURRENT ANSWER */}

                        {question.answer && (
                          <div
                            className="
                                mt-4
                                rounded-xl
                                bg-green-50
                                dark:bg-green-500/10
                                p-4
                              "
                          >
                            <p className="text-xs font-bold text-green-600">
                              Current answer
                            </p>

                            <p className="mt-1 text-sm dark:text-gray-200">
                              {question.answer}
                            </p>

                            <p className="mt-2 text-xs text-gray-500">
                              Answered by {question.answeredBy || "Admin"}
                            </p>
                          </div>
                        )}

                        {/* ANSWER FORM */}

                        {answerId === question.id && (
                          <div className="mt-4">
                            <textarea
                              rows={4}
                              value={answerText}
                              onChange={(event) =>
                                setAnswerText(event.target.value)
                              }
                              placeholder="Write the answer the customer will see..."
                              className="
                                  w-full
                                  rounded-xl
                                  border
                                  border-gray-300
                                  dark:border-[#33476b]
                                  bg-white
                                  dark:bg-[#172033]
                                  text-gray-900
                                  dark:text-white
                                  p-3
                                  outline-none
                                  focus:ring-2
                                  focus:ring-blue-500
                                "
                            />

                            <div className="mt-2 flex gap-2">
                              <button
                                type="button"
                                disabled={busyId === question.id}
                                onClick={() => saveAnswer(question)}
                                className="
                                    px-4 py-2
                                    rounded-xl
                                    bg-green-600
                                    text-white
                                    font-semibold
                                  "
                              >
                                Publish answer
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setAnswerId(null);
                                  setAnswerText("");
                                }}
                                className="
                                    px-4 py-2
                                    rounded-xl
                                    border
                                    dark:border-[#33476b]
                                    dark:text-white
                                  "
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}

                        {/* QUESTION ACTIONS */}

                        <div className="mt-4 flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setAnswerId(question.id);

                              setAnswerText(question.answer || "");
                            }}
                            className="
                                px-4 py-2
                                rounded-xl
                                bg-blue-600
                                text-white
                                font-semibold
                                flex items-center
                                gap-2
                              "
                          >
                            <FaQuestionCircle />

                            {question.answer
                              ? "Edit Answer"
                              : "Answer Question"}
                          </button>

                          <button
                            type="button"
                            disabled={busyId === question.id}
                            onClick={() => deleteQuestion(question)}
                            className="
                                px-4 py-2
                                rounded-xl
                                border
                                border-red-200
                                text-red-600
                                font-semibold
                                flex items-center
                                gap-2
                              "
                          >
                            <FaTrash />
                            Delete
                          </button>
                        </div>
                      </article>
                    ))}

                    {((activeTab === "questions" &&
                      !unansweredQuestions.length) ||
                      (activeTab === "answered" &&
                        !answeredQuestions.length)) && (
                      <div
                        className="
                          text-center
                          py-12
                          text-gray-500
                        "
                      >
                        No questions in this section.
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReviews;
