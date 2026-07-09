# Device Communication Simulator

An interactive, web-based visual simulator demonstrating core Operating System I/O management techniques: **Polling**, **Interrupts**, and **Direct Memory Access (DMA)**. This tool serves as an educational resource to help students and developers visualize how CPU, memory, I/O modules, and peripheral hardware interact under different I/O schemes.

🖥️ **Live Demo:** [NirvanaCode1002.github.io/Device-Communication-Simulator](https://nirvanacode1002.github.io/Device-Communication-Simulator/) *(or host it on GitHub Pages)*

---

## 🏛️ System Architecture

The simulator models a standard system bus architecture containing:
*   **Central Processing Unit (CPU):** Executes instructions, manages data transfer, and processes interrupts.
*   **System Memory (RAM):** Storage area where data is ultimately read from or written to.
*   **I/O Module:** Acts as a bridge between the system bus and the peripheral device.
*   **I/O Device:** The peripheral hardware (e.g., keyboard, disk) performing the physical I/O.
*   **Buses:** Address Bus, Data Bus, and Control Bus.

---

## ⚙️ I/O Techniques Simulated

### 1. 🟡 Polling (Programmed I/O)
*   **Concept:** The CPU continuously queries the device's status register (busy-waiting on the "Ready Bit") until the device is ready to transmit/receive data.
*   **CPU Utilization:** **High/Wasted (100%)** — The CPU cannot perform other tasks while waiting.
*   **Efficiency:** Low (⭐⭐).

### 2. 🔵 Interrupt-Driven I/O
*   **Concept:** The CPU issues an I/O command and goes off to perform other useful tasks. When the I/O device is ready, it sends an interrupt signal (Hardware Interrupt) to the CPU. The CPU suspends its current work, saves its state, handles the I/O transfer, and then resumes its previous execution.
*   **CPU Utilization:** **Medium/Balanced** — CPU is utilized only when necessary.
*   **Efficiency:** High (⭐⭐⭐⭐).

### 3. 🔴 Direct Memory Access (DMA)
*   **Concept:** The CPU delegates the entire block transfer to a dedicated DMA Controller. The DMA controller transfers blocks of data directly between the device and memory over the system bus, bypassing the CPU. Once the transfer completes, the DMA controller interrupts the CPU once.
*   **CPU Utilization:** **Minimal** — CPU is only involved at the start (setup) and end (completion interrupt) of the transfer.
*   **Efficiency:** Excellent (⭐⭐⭐⭐⭐).

---

## 🎮 Simulator Features

*   **Mode Selector:** Switch seamlessly between Polling, Interrupt, and DMA modes.
*   **Configurable Data Size:** Adjust the total data size to transfer (1 - 100 bytes).
*   **Speed Control:** Speed up or slow down the execution to examine the step-by-step cycle-level flow.
*   **Real-time Animations:** Watch data packets traverse the bus dynamically.
*   **Performance Metrics:** Compare CPU Usage, CPU Cycles consumed, and overall efficiency ratings in real-time.
*   **Live Simulation Log:** Detailed, time-stamped log showing exactly what the CPU, OS, and hardware are doing.

---

## 🚀 How to Run Locally

Since this is a client-side web application built with vanilla web technologies, running it is simple:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/NirvanaCode1002/Device-Communication-Simulator.git
    cd Device-Communication-Simulator
    ```
2.  **Open in browser:**
    Simply open the `index.html` file in any modern web browser.
    
    *Or run a local server (e.g., using VS Code Live Server extension or Python):*
    ```bash
    python -m http.server 8000
    ```
    Then visit `http://localhost:8000` in your browser.

---

## 📂 Project Structure

```
Device-Communication-Simulator/
├── index.html     # HTML5 structure, semantic layouts, and architecture diagram UI
├── style.css      # Custom styling, dark mode themes, and glassmorphic card effects
├── simulator.js   # Main simulation engine, scheduling, metrics, and animations
└── README.md      # Project documentation
```

---

## 📘 Underlying OS Concepts Highlighted

*   **OS as a Resource Manager:** How the operating system manages CPU cycles and schedules resource usage efficiently.
*   **System Calls:** The software mechanism used by programs to request services from the OS kernel.
*   **Device Drivers:** Translating generic OS I/O commands into device-specific instructions.

---

## 🤝 Contributing

Contributions are welcome! If you want to enhance the animations, add new simulation scenarios (e.g., programmed I/O without polling, double buffering), or improve styling, feel free to fork the repository and submit a pull request.
