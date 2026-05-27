export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-brown-base flex justify-center">
      <div
        className="w-full relative overflow-hidden"
        style={{ maxWidth: '430px', minHeight: '100dvh' }}
      >
        {children}
      </div>
    </div>
  );
}
