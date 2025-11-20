import React from "react";

const Speed = () => {
  return (
    <div className="container mx-auto px-4 max-w-[1368px] p-30">
      <div className="flex items-center flex-col">
        <div className="flex flex-col items-center justify-center">
          <div className="text-sm border-2 border-green-700 rounded-xl p-2 text-green-500 font-mono mb-8">
            <span>FEATURES</span>
          </div>
          <h1 className="font-black text-amber-50 text-[60px] mb-[24px] leading-[60px] tracking-[0] text-center align-middle">
            BUILT FOR <i className="text-green-500">SPEED</i>
          </h1>
          <p className="font-normal text-[18px] leading-[28px] text-center align-middle text-amber-50">
            Everything you need to dominate Telegram automation. Nothing <br />{" "}
            you don't.
          </p>
        </div>
        <div className="flex items-center flex-wrap gap-[24px] mt-16 justify-center">
          <div
            className="bg-black text-white p-8 max-w-sm rounded-xl border border-green-500/50 shadow-lg shadow-green-500/10"
            style={{
              boxShadow:
                "0 0 10px rgba(0, 255, 0, 0.3), inset 0 0 5px rgba(0, 255, 0, 0.1)",
            }}
          >
            <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-lg bg-green-500">
              <i className="fas fa-bolt text-black text-xl"></i>
            </div>

            <h2 className="text-2xl font-bold mb-4">Zero-Code Builder</h2>

            <p className="text-base text-gray-300 leading-relaxed">
              Drag, drop, deploy. No coding required. Build complex automation
              workflows with our visual interface.
            </p>
          </div>
          <div
            className="bg-black text-white p-8 max-w-sm rounded-xl border border-green-500/50 shadow-lg shadow-green-500/10"
            style={{
              boxShadow:
                "0 0 10px rgba(0, 255, 0, 0.3), inset 0 0 5px rgba(0, 255, 0, 0.1)",
            }}
          >
            <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-lg bg-green-500">
              <i className="fas fa-bolt text-black text-xl"></i>
            </div>

            <h2 className="text-2xl font-bold mb-4">Lightning Fast</h2>

            <p className="text-base text-gray-300 leading-relaxed">
              Deploy in seconds. Scale instantly. Our infrastructure handles
              millions of messages without breaking a sweat.
            </p>
          </div>
          <div
            className="bg-black  text-white p-8 max-w-sm rounded-xl border border-green-500/50 shadow-lg shadow-green-500/10"
            style={{
              boxShadow:
                "0 0 10px rgba(0, 255, 0, 0.3), inset 0 0 5px rgba(0, 255, 0, 0.1)",
            }}
          >
            <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-lg bg-green-500">
              <i className="fas fa-bolt text-black text-xl"></i>
            </div>

            <h2 className="text-2xl font-bold mb-4">Bank-Grade Security</h2>

            <p className="text-base text-gray-300 leading-relaxed">
              End-to-end encryption. SOC 2 compliant. Your data stays yours
              compliant. Your data stays yours. Always.
            </p>
          </div>
          <div
            className="bg-black text-white p-8 max-w-sm rounded-xl border border-green-500/50 shadow-lg shadow-green-500/10"
            style={{
              boxShadow:
                "0 0 10px rgba(0, 255, 0, 0.3), inset 0 0 5px rgba(0, 255, 0, 0.1)",
            }}
          >
            <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-lg bg-green-500">
              <i className="fas fa-bolt text-black text-xl"></i>
            </div>

            <h2 className="text-2xl font-bold mb-4">Custom Code Support</h2>

            <p className="text-base text-gray-300 leading-relaxed">
              Need more power? Drop in your own code. Python, Node.js, or
              webhooks—we support it all.
            </p>
          </div>
          <div
            className="bg-black text-white p-8 max-w-sm rounded-xl border border-green-500/50 shadow-lg shadow-green-500/10"
            style={{
              boxShadow:
                "0 0 10px rgba(0, 255, 0, 0.3), inset 0 0 5px rgba(0, 255, 0, 0.1)",
            }}
          >
            <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-lg bg-green-500">
              <i className="fas fa-bolt text-black text-xl"></i>
            </div>

            <h2 className="text-2xl font-bold mb-4">AI-Powered</h2>

            <p className="text-base text-gray-300 leading-relaxed">
              Built-in GPT integration. Natural language processing. Sentiment
              analysis. The AI is already trained.
            </p>
          </div>
          <div
            className="bg-black text-white p-8 max-w-sm rounded-xl border border-green-500/50 shadow-lg shadow-green-500/10"
            style={{
              boxShadow:
                "0 0 10px rgba(0, 255, 0, 0.3), inset 0 0 5px rgba(0, 255, 0, 0.1)",
            }}
          >
            <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-lg bg-green-500">
              <i className="fas fa-bolt text-black text-xl"></i>
            </div>

            <h2 className="text-2xl font-bold mb-4">API Everything</h2>

            <p className="text-base text-gray-300 leading-relaxed">
              Connect to any service. Stripe, PayPal, databases, CRMs. If it has
              an API, we can integrate it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Speed;
