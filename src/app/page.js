import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-sm w-full text-center transform hover:scale-105 transition duration-300 md:max-w-md lg:max-w-lg">
        {}
        <img
          src="cat.jpg"
          alt="Profile"
          className="w-32 h-32 mx-auto rounded-full border-4 border-red-500 mb-4"
        />

        {}
        <h2 className="text-2xl font-semibold text-gray-800">
          Luis Bryan Formentera
        </h2>
        <p className="text-gray-600 mt-2">
          Always learning new things. Eager to learn and create web dev. Ad Melioria.
        </p>

        {}
        <div className="flex justify-center space-x-6 mt-6">
          {}
          <a
            href="https://www.facebook.com/formenteraluis.12/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 transition"
            aria-label="Facebook"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.2 1.8.2v2h-1c-1 0-1.3.6-1.3 1.2V12h2.2l-.3 3h-1.9v7A10 10 0 0022 12z" />
            </svg>
          </a>

          {}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-800 hover:text-black transition"
            aria-label="GitHub"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                fillRule="evenodd"
                d="M12 2a10 10 0 00-3.162 19.489c.5.092.683-.217.683-.483 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.341-3.369-1.341-.455-1.157-1.11-1.465-1.11-1.465-.907-.62.069-.608.069-.608 1.003.071 1.53 1.03 1.53 1.03.892 1.528 2.341 1.087 2.91.832.092-.647.35-1.087.636-1.338-2.22-.252-4.555-1.11-4.555-4.943 0-1.091.39-1.985 1.03-2.682-.103-.253-.447-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.706.115 2.506.338 1.91-1.294 2.749-1.025 2.749-1.025.546 1.377.202 2.394.1 2.647.64.697 1.028 1.591 1.028 2.682 0 3.842-2.338 4.687-4.566 4.935.359.31.678.921.678 1.856 0 1.338-.012 2.418-.012 2.746 0 .268.18.58.688.481A10 10 0 0012 2z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </div>
      </div>
    </main>
  );
}

