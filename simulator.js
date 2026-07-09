// Device Communication Simulator
class DeviceCommunicationSimulator {
  constructor() {
    this.currentMode = "polling"; // polling, interrupt, dma
    this.isRunning = false;
    this.cpuUsage = 0;
    this.cpuCycles = 0;
    this.transferredBytes = 0;
    this.totalBytes = 50;
    this.readyBit = false;
    this.simulationInterval = null;
    this.dmaActive = false;
    this.interruptPending = false;

    this.init();
  }

  init() {
    this.bindEvents();
    this.updateDisplay();
    this.addLog(
      "🖥️ System initialized. Ready to simulate I/O techniques.",
      "system",
    );
  }

  bindEvents() {
    // Technique selection buttons
    document.querySelectorAll(".tech-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.setMode(btn.dataset.mode);
      });
    });

    // Run simulation button
    document.getElementById("runSimulation").addEventListener("click", () => {
      this.runSimulation();
    });

    // Reset button
    document.getElementById("resetSimulation").addEventListener("click", () => {
      this.resetSimulation();
    });

    // Clear log button
    document.getElementById("clearLog").addEventListener("click", () => {
      document.getElementById("logContainer").innerHTML = "";
      this.addLog("📋 Log cleared.", "system");
    });

    // Data size slider
    const dataSizeSlider = document.getElementById("dataSize");
    dataSizeSlider.addEventListener("input", (e) => {
      this.totalBytes = parseInt(e.target.value);
      document.getElementById("dataSizeValue").textContent = this.totalBytes;
      document.getElementById("totalData").textContent = this.totalBytes;
      this.resetSimulation();
    });

    // Speed slider
    const speedSlider = document.getElementById("speed");
    speedSlider.addEventListener("input", (e) => {
      const speed = parseInt(e.target.value);
      const speedText = this.getSpeedText(speed);
      document.getElementById("speedValue").textContent = speedText;
    });
  }

  getSpeedText(speed) {
    const speeds = [
      "Slowest",
      "Very Slow",
      "Slow",
      "Below Normal",
      "Normal",
      "Above Normal",
      "Fast",
      "Very Fast",
      "Faster",
      "Fastest",
    ];
    return speeds[speed - 1] || "Normal";
  }

  setMode(mode) {
    this.currentMode = mode;
    this.resetSimulation();

    // Update UI
    document.querySelectorAll(".tech-btn").forEach((btn) => {
      btn.classList.remove("active");
      if (btn.dataset.mode === mode) {
        btn.classList.add("active");
      }
    });

    // Update technique cards
    document.querySelectorAll(".technique-card").forEach((card) => {
      card.classList.remove("active");
    });

    // Show/hide DMA status
    const dmaStatus = document.getElementById("dmaStatus");
    if (mode === "dma") {
      dmaStatus.style.display = "block";
      this.addLog(
        "🔴 DMA Mode activated. Direct Memory Access controller ready.",
        "info",
      );
    } else {
      dmaStatus.style.display = "none";
    }

    // Update technique info display
    const techInfo = document.getElementById("techniqueInfo");
    const techNames = {
      polling: "🟡 Polling Mode - CPU actively checking device status",
      interrupt: "🔵 Interrupt Mode - Device signals CPU when ready",
      dma: "🔴 DMA Mode - Direct Memory Access without CPU involvement",
    };
    techInfo.innerHTML = techNames[mode];

    this.addLog(`📌 Mode changed to: ${mode.toUpperCase()}`, "system");
  }

  resetSimulation() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }

    this.isRunning = false;
    this.cpuUsage = 0;
    this.cpuCycles = 0;
    this.transferredBytes = 0;
    this.readyBit = false;
    this.dmaActive = false;
    this.interruptPending = false;

    this.updateDisplay();
    this.resetFlowAnimation();
    this.addLog("🔄 Simulation reset. Ready for new run.", "system");
  }

  resetFlowAnimation() {
    document.querySelectorAll(".flow-item").forEach((item) => {
      item.classList.remove("active");
    });
  }

  runSimulation() {
    if (this.isRunning) {
      this.addLog(
        "⚠️ Simulation already running. Reset to start new.",
        "warning",
      );
      return;
    }

    this.resetSimulation();
    this.isRunning = true;

    const speed = parseInt(document.getElementById("speed").value);
    const intervalTime = 1000 / (speed * 2);

    this.addLog(
      `▶️ Starting simulation in ${this.currentMode.toUpperCase()} mode...`,
      "info",
    );
    this.addLog(`📦 Data to transfer: ${this.totalBytes} bytes`, "info");

    switch (this.currentMode) {
      case "polling":
        this.runPollingSimulation(intervalTime);
        break;
      case "interrupt":
        this.runInterruptSimulation(intervalTime);
        break;
      case "dma":
        this.runDMASimulation(intervalTime);
        break;
    }
  }

  runPollingSimulation(intervalTime) {
    this.addLog(
      "🟡 POLLING: CPU will continuously check device status (busy-waiting)...",
      "info",
    );

    this.simulationInterval = setInterval(() => {
      if (!this.isRunning) return;

      // Polling: CPU constantly checks
      this.cpuCycles++;
      this.cpuUsage = Math.min(100, this.cpuUsage + 5);

      // Simulate checking ready bit
      if (this.transferredBytes < this.totalBytes) {
        // Random chance of device being ready (increases with time)
        const readyChance = Math.random();
        if (readyChance > 0.7 || this.transferredBytes === 0) {
          this.readyBit = true;
          this.transferredBytes = Math.min(
            this.totalBytes,
            this.transferredBytes + 5,
          );
          this.addLog(
            `🟡 Polling: Device ready, transferred ${Math.min(5, this.totalBytes - this.transferredBytes + 5)} bytes`,
            "info",
          );
        } else {
          this.readyBit = false;
        }
      }

      this.updateDisplay();
      this.animateDataFlow();

      if (this.transferredBytes >= this.totalBytes) {
        this.completeSimulation();
      }
    }, intervalTime);
  }

  runInterruptSimulation(intervalTime) {
    this.addLog(
      "🔵 INTERRUPT: CPU will handle tasks until device signals interrupt...",
      "info",
    );

    // Simulate CPU doing other work
    let otherWorkCycles = 0;

    this.simulationInterval = setInterval(() => {
      if (!this.isRunning) return;

      if (this.transferredBytes < this.totalBytes) {
        if (!this.interruptPending) {
          // CPU doing other work (low usage)
          this.cpuUsage = Math.max(10, this.cpuUsage - 2);
          otherWorkCycles++;

          // Random chance of interrupt
          if (Math.random() > 0.8 || otherWorkCycles > 5) {
            this.interruptPending = true;
            this.addLog("🔔 INTERRUPT SIGNAL received from device!", "warning");
            otherWorkCycles = 0;
          }
        } else {
          // CPU handling interrupt
          this.cpuCycles++;
          this.cpuUsage = Math.min(100, this.cpuUsage + 15);
          this.transferredBytes = Math.min(
            this.totalBytes,
            this.transferredBytes + 8,
          );
          this.readyBit = true;
          this.addLog(
            `🔵 Handling interrupt: Transferred ${Math.min(8, this.totalBytes - this.transferredBytes + 8)} bytes`,
            "info",
          );
          this.interruptPending = false;
          this.readyBit = false;
        }
      }

      this.updateDisplay();
      this.animateDataFlow();

      if (this.transferredBytes >= this.totalBytes) {
        this.completeSimulation();
      }
    }, intervalTime);
  }

  runDMASimulation(intervalTime) {
    this.addLog(
      "🔴 DMA: DMA controller handling data transfer directly to memory...",
      "info",
    );

    let dmaProgress = 0;
    this.dmaActive = true;

    this.simulationInterval = setInterval(() => {
      if (!this.isRunning) return;

      if (this.transferredBytes < this.totalBytes) {
        // DMA transfers data without CPU
        this.dmaActive = true;
        document.getElementById("dmaState").textContent = "Transferring...";

        // DMA burst transfer
        const burstSize = 15;
        this.transferredBytes = Math.min(
          this.totalBytes,
          this.transferredBytes + burstSize,
        );
        dmaProgress = (this.transferredBytes / this.totalBytes) * 100;

        // Minimal CPU usage for initialization only
        if (this.cpuCycles === 0) {
          this.cpuCycles++;
          this.cpuUsage = 5;
          this.addLog(
            "🔴 DMA: CPU initialized transfer, now free for other tasks",
            "success",
          );
        }

        this.readyBit = true;
        this.addLog(
          `🔴 DMA Transfer: ${burstSize} bytes moved directly to memory (${Math.round((this.transferredBytes / this.totalBytes) * 100)}% complete)`,
          "info",
        );
        this.readyBit = false;
      }

      this.updateDisplay();
      this.animateDataFlow(true);

      if (this.transferredBytes >= this.totalBytes) {
        this.completeSimulation();
      }
    }, intervalTime / 2); // DMA is faster
  }

  animateDataFlow(isDMA = false) {
    const flowItems = document.querySelectorAll(".flow-item");
    flowItems.forEach((item) => item.classList.remove("active"));

    if (isDMA && this.currentMode === "dma") {
      // DMA flow: Memory ↔ Device (bypassing CPU)
      setTimeout(
        () => document.getElementById("flowMemory")?.classList.add("active"),
        0,
      );
      setTimeout(
        () => document.getElementById("flowIO")?.classList.add("active"),
        200,
      );
      setTimeout(
        () => document.getElementById("flowDevice")?.classList.add("active"),
        400,
      );
      setTimeout(() => this.resetFlowAnimation(), 600);
    } else {
      // Normal flow: CPU → Memory → I/O → Device
      setTimeout(
        () => document.getElementById("flowCpu")?.classList.add("active"),
        0,
      );
      setTimeout(
        () => document.getElementById("flowMemory")?.classList.add("active"),
        200,
      );
      setTimeout(
        () => document.getElementById("flowIO")?.classList.add("active"),
        400,
      );
      setTimeout(
        () => document.getElementById("flowDevice")?.classList.add("active"),
        600,
      );
      setTimeout(() => this.resetFlowAnimation(), 800);
    }
  }

  updateDisplay() {
    // Update CPU usage
    document.getElementById("cpuUsageFill").style.width = `${this.cpuUsage}%`;
    document.getElementById("cpuUsage").textContent = Math.round(this.cpuUsage);
    document.getElementById("cpuCycles").textContent = this.cpuCycles;

    // Update device status
    const deviceFillPercent = (this.transferredBytes / this.totalBytes) * 100;
    document.getElementById("deviceFill").style.width = `${deviceFillPercent}%`;
    document.getElementById("transferred").textContent = this.transferredBytes;
    document.getElementById("totalData").textContent = this.totalBytes;

    const readyBitSpan = document.getElementById("readyBit");
    if (this.readyBit) {
      readyBitSpan.textContent = "ON";
      readyBitSpan.className = "ready-bit-active";
    } else {
      readyBitSpan.textContent = "OFF";
      readyBitSpan.className = "ready-bit-inactive";
    }

    // Update DMA status if in DMA mode
    if (this.currentMode === "dma") {
      const dmaState =
        this.dmaActive && this.transferredBytes < this.totalBytes
          ? "Transferring..."
          : this.transferredBytes >= this.totalBytes
            ? "Completed"
            : "Idle";
      document.getElementById("dmaState").textContent = dmaState;
    }
  }

  completeSimulation() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }

    this.isRunning = false;
    this.readyBit = false;
    this.dmaActive = false;

    // Calculate efficiency metrics
    const efficiency = this.calculateEfficiency();

    this.addLog("✅ Simulation completed successfully!", "success");
    this.addLog(`📊 Final Statistics:`, "success");
    this.addLog(`   • Technique: ${this.currentMode.toUpperCase()}`, "success");
    this.addLog(`   • Total Data: ${this.totalBytes} bytes`, "success");
    this.addLog(`   • CPU Cycles: ${this.cpuCycles}`, "success");
    this.addLog(
      `   • Average CPU Usage: ${Math.round(this.cpuUsage)}%`,
      "success",
    );
    this.addLog(`   • Efficiency Rating: ${efficiency}`, "success");

    this.updateDisplay();

    // Highlight efficiency comparison
    this.showEfficiencyComparison();
  }

  calculateEfficiency() {
    const efficiencyRatings = {
      polling: "⭐ (Poor - Wasted CPU cycles)",
      interrupt: "⭐⭐⭐⭐ (Good - Efficient CPU usage)",
      dma: "⭐⭐⭐⭐⭐ (Excellent - Minimal CPU involvement)",
    };
    return efficiencyRatings[this.currentMode];
  }

  showEfficiencyComparison() {
    const efficiencies = {
      Polling: "CPU constantly checks - Inefficient",
      Interrupt: "Device signals CPU - Efficient",
      DMA: "Direct Memory Access - Most Efficient",
    };

    this.addLog(`💡 Efficiency Comparison:`, "system");
    this.addLog(`   🔸 Polling: ${efficiencies.Polling}`, "system");
    this.addLog(`   🔸 Interrupt: ${efficiencies.Interrupt}`, "system");
    this.addLog(`   🔸 DMA: ${efficiencies.DMA}`, "system");
  }

  addLog(message, type = "info") {
    const logContainer = document.getElementById("logContainer");
    const logEntry = document.createElement("div");
    const timestamp = new Date().toLocaleTimeString();
    logEntry.className = `log-entry ${type}`;
    logEntry.innerHTML = `[${timestamp}] ${message}`;
    logContainer.appendChild(logEntry);
    logContainer.scrollTop = logContainer.scrollHeight;
  }
}

// Initialize simulator when page loads
document.addEventListener("DOMContentLoaded", () => {
  const simulator = new DeviceCommunicationSimulator();

  // Add tooltips and additional UI enhancements
  console.log("Device Communication Simulator - Ready");
});
