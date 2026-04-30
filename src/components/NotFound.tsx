import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Terminal, Server, AlertTriangle, RefreshCw, Home, Github } from "lucide-react";

const errorMessages = [
  "404: Resource not found",
  "Connection timeout",
  "Pipeline failed",
  "Deployment error",
  "Service unavailable",
  "DNS resolution failed",
  "Container not found",
  "API endpoint missing"
];

const logMessages = [
  "$ kubectl get pods",
  "No resources found in default namespace.",
  "$ docker ps -a",
  "CONTAINER ID   IMAGE     COMMAND   CREATED   STATUS    PORTS     NAMES",
  "$ systemctl status nginx",
  "● nginx.service - A high performance web server",
  "   Active: active (running) since Mon 2026-05-01 12:00:00 MSK",
  "$ curl -I http://localhost:3000",
  "HTTP/1.1 404 Not Found",
  "Server: nginx/1.22.0",
  "$ tail -f /var/log/nginx/error.log",
  "2026/05/01 12:00:00 [error] 404#404: *1 open() failed (2: No such file or directory)"
];

export function NotFound() {
  const [currentError, setCurrentError] = useState(0);
  const [currentLog, setCurrentLog] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const errorInterval = setInterval(() => {
      setCurrentError((prev) => (prev + 1) % errorMessages.length);
    }, 3000);

    const logInterval = setInterval(() => {
      setCurrentLog((prev) => (prev + 1) % logMessages.length);
    }, 2000);

    return () => {
      clearInterval(errorInterval);
      clearInterval(logInterval);
    };
  }, []);

  useEffect(() => {
    const message = logMessages[currentLog];
    let index = 0;
    setIsTyping(true);
    setDisplayText("");

    const typeInterval = setInterval(() => {
      if (index < message.length) {
        setDisplayText((prev) => prev + message[index]);
        index++;
      } else {
        setIsTyping(false);
        clearInterval(typeInterval);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [currentLog]);

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleGoHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/20 rounded-full"
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="max-w-4xl w-full">
          {/* Main 404 Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-flex items-center gap-4 mb-6"
            >
              <Terminal className="w-16 h-16 text-primary" />
              <div className="text-8xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                404
              </div>
              <AlertTriangle className="w-16 h-16 text-secondary" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-4xl font-bold mb-4"
            >
              Resource Not Found
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="p-4 bg-card/50 backdrop-blur-xl rounded-2xl border border-border mb-8"
            >
              <p className="text-muted-foreground font-mono text-lg mb-2">
                Status: <span className="text-destructive">{errorMessages[currentError]}</span>
              </p>
              <p className="text-muted-foreground text-sm">
                The requested resource could not be found on this server.
              </p>
            </motion.div>
          </motion.div>

          {/* Terminal Simulation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-8"
          >
            <div className="bg-black/80 backdrop-blur-xl rounded-2xl border border-border p-6 font-mono text-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-400 ml-2">terminal</span>
              </div>
              
              <div className="space-y-2">
                <div className="text-green-400">
                  $ sudo systemctl status portfolio-site
                </div>
                <div className="text-gray-400">
                  ● portfolio-site.service - Personal Portfolio Site
                </div>
                <div className="text-gray-400">
                  Loaded: loaded (/etc/systemd/system/portfolio-site.service; enabled; vendor preset: enabled)
                </div>
                <div className="text-yellow-400">
                  Active: <span className="text-red-400">failed</span> (Result: exit-code) since Mon 2026-05-01 12:00:00 MSK; 1min ago
                </div>
                <div className="text-gray-400 mt-2">
                  {displayText}
                  {isTyping && <span className="animate-pulse">_</span>}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGoHome}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/80 transition-all duration-300 flex items-center gap-2 font-mono"
            >
              <Home className="w-4 h-4" />
              Go Home
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-all duration-300 flex items-center gap-2 font-mono"
            >
              <RefreshCw className="w-4 h-4" />
              Retry
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/Mayzic"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-all duration-300 flex items-center gap-2 font-mono"
            >
              <Github className="w-4 h-4" />
              GitHub
            </motion.a>
          </motion.div>

          {/* Server Status Animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 flex justify-center"
          >
            <div className="flex items-center gap-4 p-4 bg-card/30 backdrop-blur-xl rounded-xl border border-border">
              <Server className="w-5 h-5 text-primary animate-pulse" />
              <span className="text-sm text-muted-foreground font-mono">
                Server Status: <span className="text-destructive animate-pulse">DOWN</span>
              </span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <RefreshCw className="w-4 h-4 text-muted-foreground" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
