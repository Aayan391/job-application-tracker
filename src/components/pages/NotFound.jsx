
import React from 'react'
import { useNavigate,Link } from 'react-router'
import { FaBriefcase } from 'react-icons/fa'

export default function NotFound() {

  const navigate = useNavigate()

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">

        <div className="text-center max-w-lg">

          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-5 rounded-2xl">
              <FaBriefcase className="text-4xl text-blue-600 dark:text-blue-400" />
            </div>
          </div>

          <h1 className="text-8xl font-extrabold text-blue-600">
            404
          </h1>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mt-4">
            Page Not Found
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">
            Oops! The page you're looking for doesn't exist
            or may have been moved. Let's get you back on track.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">

            <Link
              to="/"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Back to Dashboard
            </Link>

            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              Go Back
            </button>

          </div>

        </div>
      </div>
    </>
  )
}
