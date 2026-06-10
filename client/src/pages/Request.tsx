import { useForm } from "react-hook-form";
import { useState } from "react";

interface RequestForm {
  title: string;
  author: string;
  email: string;
  reason: string;
}

const Request = () => {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RequestForm>();

  const onSubmit = (data: RequestForm) => {
    console.log("Book request:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-8">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold">Request a Book</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-3">
            Cannot find what you are looking for? Tell us and we will try to add it.
          </p>
        </div>
        {submitted && (
          <div className="alert alert-success mb-6">
            <span>Request submitted! We will review it soon.</span>
          </div>
        )}
        <form
          className="space-y-4 bg-base-200 dark:bg-slate-800 p-8 rounded-2xl"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div>
            <label className="label" htmlFor="title">
              <span className="label-text">Book Title</span>
            </label>
            <input
              id="title"
              className="input input-bordered w-full"
              {...register("title", { required: "Title is required" })}
            />
            {errors.title && (
              <p className="text-error text-sm mt-1">{errors.title.message}</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="author">
              <span className="label-text">Author</span>
            </label>
            <input
              id="author"
              className="input input-bordered w-full"
              {...register("author", { required: "Author is required" })}
            />
            {errors.author && (
              <p className="text-error text-sm mt-1">{errors.author.message}</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="email">
              <span className="label-text">Your Email</span>
            </label>
            <input
              id="email"
              type="email"
              className="input input-bordered w-full"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-error text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="reason">
              <span className="label-text">Why do you want this book?</span>
            </label>
            <textarea
              id="reason"
              className="textarea textarea-bordered w-full"
              rows={4}
              {...register("reason", { required: "Please tell us why" })}
            />
            {errors.reason && (
              <p className="text-error text-sm mt-1">{errors.reason.message}</p>
            )}
          </div>
          <button type="submit" className="btn btn-primary w-full">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default Request;
