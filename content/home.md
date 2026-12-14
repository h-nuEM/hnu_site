# Eric Mottay

I am a laser engineer and a co-founder of Amplitude, where I spent twenty years developing ultrafast lasers for industry. Through h-nu, I work on photonics projects, mainly on machine learning for industrial laser processing.

[Explore the projects ↓](#ai-for-laser-processing) [Get in touch →](contact.html)

## AI for laser processing

### Self-optimized laser processing

Automatic and simultaneous optimization of ablation depth, surface roughness and processing time using a custom Bayesian optimization algorithm. The process is material independent and finds optimized targets in a few iterations only

*Closed-loop control of ablation depth and surface roughness by Bayesian optimization with inline confocal metrology* · Journal of Laser Applications, submitted

![Laser workstation used for the self-optimization experiments](images/laser-workstation.webp)

![Three plots of depth, roughness and machining time over successive trials](images/machining-time.png)
*Two settings reached the 20 µm target with a roughness near 0.2 µm. The second one machines 2.5 times faster.*

### Multimodal online diagnostics for machine learning

Online prediction of ablation depth and surface roughness from four inexpensive sensors: a photodiode, a microphone, a spectrometer and a camera. A separate model is trained for each sensor, and an integrated model combines their predictions. The integrated model matches the accuracy of the best single sensor and is robust to sensor degradation or loss.

[Machine learning-assisted laser thinning of silicon using integrated multimodal online diagnostics](https://doi.org/10.1117/12.3079273) · SPIE, 2026

![The ALPhANOV laser workstation and its sensors](images/multimodal.jpg)
*Multimodal workstation*

### Controlled ablation of silicon for integrated circuit analysis

Failure analysis of integrated circuits requires thinning the silicon die to less than 50 µm from the active circuit, with good surface quality. Custom models predict the ablation depth and surface roughness from the laser parameters, and a generative adversarial network outputs the full surface texture map.

[Machine learning-assisted optimization of surface roughness on silicon](https://www.spiedigitallibrary.org/conference-proceedings-of-spie/PC13351/PC1335111/Machine-learning-assisted-optimization-of-surface-roughness-on-silicon/10.1117/12.3039016.full) · SPIE, 2025

![Schematic of the generative adversarial network and the regressor](images/silicon-thinning.png)
*A regressor scales the texture maps from the adversarial network to the predicted depth and roughness.*

### Small dataset, physics-informed machine learning model

Analytical models, such as the two-temperature model of ultrafast laser ablation, predict general trends but deviate from experiment. Machine learning models require significant data to achieve good accuracy. A hybrid model beats both approaches when working with only a few tens of data points.

[Data-efficient hybrid physics–machine learning model for ultrafast laser ablation](https://doi.org/10.2351/7.0001875) · Journal of Laser Applications, 2025

![Schematic of the hybrid model](images/ablation-depth.png)
*Hybrid model structure*

## Photonics

I've worked on a photonic sensor for animal diagnostics, on the integration of AI models into industrial workstations, and on projects in quantum photonics, among others.

I sit on boards of directors and advisory boards of companies and non-profit organizations. I have also contributed to market studies and strategic analyses.

If you're developing a photonics project and would like to talk it through, [get in touch](contact.html).
