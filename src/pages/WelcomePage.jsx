import { Link } from 'react-router-dom';


export default function WelcomePage() {
  return (
    <div className="relative isolate overflow-hidden min-h-screen flex flex-col items-center justify-center text-center">
      {/* Top gradient blob */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="w-72 h-72 -translate-x-1/2 rotate-30 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-80 relative left-1/2"
        />
      </div>

      {/* Content */}
      <h1 className="text-5xl font-semibold text-gray-900">
        Welcome to Code Inbound LLP
      </h1>
      <p className="mt-4 text-lg text-gray-500">
        Please complete a short survey
      </p>
      <div className='mt-8 flex gap-2 '>
      < Link to ="/questions"  className="rounded-md bg-indigo-600 px-4 py-2 text-white font-semibold hover:bg-indigo-500">
        Get started
      </Link>
      < Link to = "/thank-you" className=" px-4 py-2 text-black font-semibold">
        Skip 
      </Link>
      </div>


      {/* Bottom gradient blob */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="w-72 h-72 -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-80 relative left-1/2"
        />
      </div>
    </div>
  );
}
