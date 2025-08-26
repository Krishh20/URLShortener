import UrlForm from "../components/UrlForm";

export default function Home() {
  return (
    <>
     
      <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
        <div className="w-full max-w-md bg-gray-50 p-8 rounded-2xl shadow-lg">
          <UrlForm />
        </div>
      </div>
    </>
  );
}
