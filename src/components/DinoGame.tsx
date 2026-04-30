import { useEffect, useRef, useState } from 'react';

export function DinoGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [uptime, setUptime] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Адаптивный размер
    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = 200;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Цвета DevOps темы
    const COLORS = {
      background: '#1a1a1a',
      docker: '#00add8',      // Docker Blue
      kubernetes: '#326ce5',  // K8s Blue
      error500: '#ef4444',    // Red for 500 errors
      yaml: '#f59e0b',        // Amber for YAML
      server: '#6b7280',      // Gray for servers
      ground: '#374151',
      text: '#e5e7eb'
    };

    // Игровые переменные
    let animationId: number;
    let gameSpeed = 3;
    let score = 0;
    let obstacles: Array<{
      x: number;
      y: number;
      width: number;
      height: number;
      type: 'error500' | 'yaml' | 'server';
      passed: boolean;
    }> = [];

    // Персонаж (Docker контейнер)
    const player = {
      x: 50,
      y: canvas.height - 40,
      width: 30,
      height: 30,
      dy: 0,
      jumpPower: -10,
      grounded: true,
      gravity: 0.5
    };

    // Отрисовка Docker контейнера
    function drawDockerContainer() {
      if (!ctx) return;
      // Тело контейнера
      ctx.fillStyle = COLORS.docker;
      ctx.fillRect(player.x, player.y, player.width, player.height);
      
      // " whale" логотип - упрощенный
      ctx.fillStyle = COLORS.background;
      ctx.fillRect(player.x + 5, player.y + 5, 20, 8);  // тело кита
      ctx.fillRect(player.x + 22, player.y + 3, 4, 4);  // хвост
      
      // Контейнерные "отверстия" (порты)
      ctx.fillStyle = COLORS.background;
      ctx.fillRect(player.x + 5, player.y + 18, 5, 5);
      ctx.fillRect(player.x + 12, player.y + 18, 5, 5);
      ctx.fillRect(player.x + 19, player.y + 18, 5, 5);
    }

    // Отрисовка препятствий
    function drawObstacle(obs: typeof obstacles[0]) {
      if (!ctx) return;
      switch (obs.type) {
        case 'error500':
          // Красный крест - ошибка 500
          ctx.fillStyle = COLORS.error500;
          ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 12px monospace';
          ctx.fillText('500', obs.x + 2, obs.y + 20);
          break;
        
        case 'yaml':
          // YAML файл - зигзаг
          if (!ctx) break;
          ctx.fillStyle = COLORS.yaml;
          ctx.beginPath();
          ctx.moveTo(obs.x, obs.y + obs.height);
          ctx.lineTo(obs.x + 5, obs.y);
          ctx.lineTo(obs.x + 10, obs.y + obs.height);
          ctx.lineTo(obs.x + 15, obs.y);
          ctx.lineTo(obs.x + 20, obs.y + obs.height);
          ctx.lineTo(obs.x + 25, obs.y);
          ctx.lineTo(obs.x + 30, obs.y + obs.height);
          ctx.fill();
          break;
        
        case 'server':
          // Упавший сервер - серый прямоугольник
          if (!ctx) break;
          ctx.fillStyle = COLORS.server;
          ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
          // Индикатор "offline"
          ctx.fillStyle = COLORS.error500;
          ctx.fillRect(obs.x + 3, obs.y + 3, 4, 4);
          break;
      }
    }

    // Генерация препятствий
    function spawnObstacle() {
      const c = canvas;
      if (!c) return;
      const types: Array<'error500' | 'yaml' | 'server'> = ['error500', 'yaml', 'server'];
      const type = types[Math.floor(Math.random() * types.length)];
      
      obstacles.push({
        x: c.width,
        y: c.height - 40,
        width: type === 'yaml' ? 30 : 25,
        height: type === 'yaml' ? 35 : 30,
        type,
        passed: false
      });
    }

    // Проверка столкновения
    function checkCollision() {
      for (const obs of obstacles) {
        if (
          player.x < obs.x + obs.width - 5 &&
          player.x + player.width - 5 > obs.x &&
          player.y < obs.y + obs.height - 5 &&
          player.y + player.height - 5 > obs.y
        ) {
          return true;
        }
      }
      return false;
    }

    // Сдвиг фона для эффекта движения
    let bgOffset = 0;

    // Игровой цикл
    function gameLoop() {
      if (!ctx || !canvas) return;

      // Очистка canvas
      ctx.fillStyle = COLORS.background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Движущийся фон - вертикальные линии (эффект скорости)
      if (gameStarted && !gameOver) {
        bgOffset -= gameSpeed * 0.5;
        if (bgOffset < -30) bgOffset = 0;
      }
      
      ctx.strokeStyle = 'rgba(55, 65, 81, 0.3)';
      ctx.lineWidth = 1;
      for (let i = bgOffset; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height - 40);
        ctx.stroke();
      }

      // Движущиеся точки (бинарный код эффект)
      for (let i = bgOffset; i < canvas.width; i += 60) {
        for (let y = 20; y < canvas.height - 60; y += 40) {
          ctx.fillStyle = 'rgba(0, 173, 216, 0.15)';
          if (Math.random() > 0.95) {
            ctx.fillRect(i, y, 2, 2);
          }
        }
      }

      // Рисуем "землю" - сетка движется вместе с игрой
      ctx.strokeStyle = COLORS.ground;
      ctx.lineWidth = 1;
      const groundOffset = (gameStarted && !gameOver) ? bgOffset : 0;
      for (let i = groundOffset; i < canvas.width; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, canvas.height - 10);
        ctx.lineTo(i + 10, canvas.height - 10);
        ctx.stroke();
      }

      // Обновление игрока (гравитация)
      if (!player.grounded) {
        player.dy += player.gravity;
        player.y += player.dy;
        
        if (player.y >= canvas.height - 40) {
          player.y = canvas.height - 40;
          player.dy = 0;
          player.grounded = true;
        }
      }

      // Рисуем игрока
      drawDockerContainer();

      // Обновление препятствий
      if (gameStarted && !gameOver) {
        // Генерация новых препятствий
        if (Math.random() < 0.01 && obstacles.length < 3) {
          // Проверяем расстояние до последнего препятствия
          const lastObstacle = obstacles[obstacles.length - 1];
          if (!lastObstacle || canvas.width - lastObstacle.x > 200) {
            spawnObstacle();
          }
        }

        // Движение препятствий
        for (let i = obstacles.length - 1; i >= 0; i--) {
          const obs = obstacles[i];
          obs.x -= gameSpeed;

          // Начисление очков
          if (!obs.passed && obs.x + obs.width < player.x) {
            obs.passed = true;
            score += 10;
            setUptime(Math.floor(score / 10));
            
            // Увеличение скорости каждые 100 очков
            if (score % 100 === 0) {
              gameSpeed += 0.5;
            }
          }

          // Удаление ушедших за экран
          if (obs.x + obs.width < 0) {
            obstacles.splice(i, 1);
          }
        }
      }

      // Рисуем препятствия
      obstacles.forEach(drawObstacle);

      // Проверка столкновения
      if (gameStarted && !gameOver && checkCollision()) {
        setGameOver(true);
        setHighScore(prev => Math.max(prev, Math.floor(score / 10)));
      }

      // Отрисовка UI
      ctx.fillStyle = COLORS.text;
      ctx.font = '14px monospace';
      ctx.fillText(`Uptime: ${Math.floor(score / 10)}s`, 10, 25);
      ctx.fillText(`Best: ${highScore}s`, canvas.width - 80, 25);

      // Сообщения
      if (!gameStarted) {
        ctx.fillStyle = COLORS.docker;
        ctx.font = 'bold 16px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Press SPACE or Click to Start', canvas.width / 2, canvas.height / 2 - 10);
        ctx.font = '12px monospace';
        ctx.fillText('Keep your containers running!', canvas.width / 2, canvas.height / 2 + 15);
        ctx.textAlign = 'left';
      }

      if (gameOver) {
        ctx.fillStyle = COLORS.error500;
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Container Crashed!', canvas.width / 2, canvas.height / 2 - 10);
        ctx.font = '14px monospace';
        ctx.fillStyle = COLORS.text;
        ctx.fillText('Press SPACE to Restart', canvas.width / 2, canvas.height / 2 + 20);
        ctx.textAlign = 'left';
      }

      animationId = requestAnimationFrame(gameLoop);
    }

    // Управление
    function jump() {
      if (!gameStarted) {
        setGameStarted(true);
        return;
      }
      
      if (gameOver) {
        // Рестарт
        setGameOver(false);
        setGameStarted(true);
        score = 0;
        gameSpeed = 3;
        obstacles = [];
        player.y = canvas.height - 40;
        player.dy = 0;
        player.grounded = true;
        return;
      }

      if (player.grounded) {
        player.dy = player.jumpPower;
        player.grounded = false;
      }
    }

    // Обработчики событий
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        jump();
      }
    };

    const handleClick = () => {
      jump();
    };

    const handleTouch = (e: TouchEvent) => {
      e.preventDefault();
      jump();
    };

    window.addEventListener('keydown', handleKeyDown);
    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('touchstart', handleTouch);

    // Запуск игры
    gameLoop();

    // Очистка
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('keydown', handleKeyDown);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('touchstart', handleTouch);
      cancelAnimationFrame(animationId);
    };
  }, [gameStarted, gameOver, highScore]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative bg-[#1a1a1a] rounded-xl border border-[#00add8]/30 overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3 bg-gradient-to-r from-[#00add8]/20 to-[#326ce5]/20 border-b border-[#00add8]/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#00add8] animate-pulse" />
            <span className="text-[#00add8] font-mono text-sm font-bold">docker run --dino</span>
          </div>
          <div className="text-[#6b7280] text-xs font-mono">
            uptime: {uptime}s
          </div>
        </div>

        {/* Game Canvas */}
        <canvas
          ref={canvasRef}
          className="w-full h-[200px] cursor-pointer touch-none"
          style={{ display: 'block' }}
        />

        {/* Footer hint */}
        <div className="px-4 py-2 bg-[#1a1a1a] border-t border-[#374151] text-center">
          <p className="text-[#6b7280] text-xs font-mono">
            Avoid 500 errors, broken YAML and crashed servers!
          </p>
        </div>
      </div>
    </div>
  );
}
