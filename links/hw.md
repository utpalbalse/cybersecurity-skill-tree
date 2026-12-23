# Hardware and embedded

Security below the operating system.

## Electronics basics

Voltage, signals, components, datasheets, soldering.

**Start with this:** [Where do I start with electronics?](https://learn.sparkfun.com/tutorials/where-do-i-start). Puts SparkFun's tutorials in order, from the first ideas to reading schematics and soldering.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Where do I start with electronics?](https://learn.sparkfun.com/tutorials/where-do-i-start) | SparkFun | Article | Free | ~5 h |
| [Lessons in Electric Circuits](https://www.allaboutcircuits.com/textbook/) | All About Circuits | Book | Free | ~40 h |
| [Circuits and Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/) | MIT OpenCourseWare | Course | Free | ~80 h |

## Embedded systems

Microcontrollers, real-time systems, memory maps, buses.

**Start with this:** [Getting started with Arduino](https://docs.arduino.cc/learn/starting-guide/getting-started-arduino/). One board explained as a whole: circuits, memory, sensors, serial buses and a first program.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Getting started with Arduino](https://docs.arduino.cc/learn/starting-guide/getting-started-arduino/) | Arduino | Article | Free | ~25 min |
| [Embedded systems for beginners](https://embeddedartistry.com/beginners/) | Embedded Artistry | Article | Free | ~5 h |
| [Making Embedded Systems, 2nd edition](https://www.oreilly.com/library/view/making-embedded-systems/9781098151539/) | O'Reilly | Book | $49/month | 12 h |

## Hardware interfaces

UART, SPI, I2C, JTAG, debug locks.

**Start with this:** [Serial communication](https://learn.sparkfun.com/tutorials/serial-communication). How a serial port works and how to wire one, with the common mistakes.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Serial Peripheral Interface](https://learn.sparkfun.com/tutorials/serial-peripheral-interface-spi) | SparkFun | Article | Free | ~10 min |
| [Serial communication](https://learn.sparkfun.com/tutorials/serial-communication) | SparkFun | Article | Free | ~15 min |
| [I2C](https://learn.sparkfun.com/tutorials/i2c) | SparkFun | Article | Free | ~15 min |
| [JTAG](https://en.wikipedia.org/wiki/JTAG) | Wikipedia | Article | Free | ~30 min |

## Chips and FPGAs

Logic design, hardware description languages, hardware trojans.

**Start with this:** [Learn Verilog](https://nandland.com/learn-verilog/). Short lessons that start with a blinking LED and build up to adders and serial ports.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Hardware trojan](https://en.wikipedia.org/wiki/Hardware_Trojan) | Wikipedia | Article | Free | ~10 min |
| [Learn Verilog](https://nandland.com/learn-verilog/) | Nandland | Article | Free | ~4 h |
| [HDLBits, small Verilog exercises](https://hdlbits.01xz.net/wiki/Main_Page) | HDLBits | Lab | Free | ~20 h |

## Connected devices

MQTT, Zigbee, companion apps, cloud back ends.

**Start with this:** [OWASP Internet of Things project](https://owasp.org/projects/internet-of-things). Gathers the IoT Top 10, a testing guide and a deliberately insecure firmware to practice on.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Getting started with MQTT](https://mqtt.org/getting-started/) | MQTT | Article | Free | ~4 min |
| [IR 8259: Foundational activities for IoT device makers](https://csrc.nist.gov/pubs/ir/8259/final) | NIST | Reference | Free | ~1 h |
| [OWASP Internet of Things project](https://owasp.org/projects/internet-of-things) | OWASP | Reference | Free | ~2 h |

## Firmware analysis

Extraction, file systems, emulation, update formats.

**Start with this:** [EMBA, a firmware security analyzer](https://github.com/e-m-b-a/emba). A free tool that unpacks firmware, checks it and can run it in emulation.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [SP 800-193: Platform Firmware Resiliency Guidelines](https://csrc.nist.gov/pubs/sp/800/193/final) | NIST | Reference | Free | ~2 h |
| [EMBA, a firmware security analyzer](https://github.com/e-m-b-a/emba) | EMBA | Tool | Free | as needed |

## Secure boot and roots of trust

Boot chains, signing, anti-rollback, TPMs, attestation.

**Start with this:** [Introduction to TPMs](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2+TC1101_IntroTPM+2024_v2/about). Has you use a TPM yourself: signing, sealing secrets and protecting stored data.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Android verified boot](https://source.android.com/docs/security/features/verifiedboot) | Android | Article | Free | ~2 min |
| [Introduction to TPMs](https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2+TC1101_IntroTPM+2024_v2/about) | OpenSecurityTraining2 | Course | Free account | ~8 h |
| [A Practical Guide to TPM 2.0](https://link.springer.com/book/10.1007/978-1-4302-6584-9) | Arthur and Challener | Book | Free | ~20 h |

## Confidential computing

TrustZone, SEV, TDX, enclaves, attestation.

**Start with this:** [Trusted execution environment](https://en.wikipedia.org/wiki/Trusted_execution_environment). What an enclave protects against, the main designs and where they are used.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [What is confidential computing?](https://learn.microsoft.com/en-us/azure/confidential-computing/overview) | Microsoft | Article | Free | ~2 min |
| [Trusted execution environment](https://en.wikipedia.org/wiki/Trusted_execution_environment) | Wikipedia | Article | Free | ~15 min |
| [OP-TEE documentation](https://optee.readthedocs.io/en/latest/) | OP-TEE | Reference | Free | ~5 h |

## Device identity

Keys set at manufacture, certificates, transfer, end of life.

**Start with this:** [Provisioning devices without certificates](https://docs.aws.amazon.com/iot/latest/developerguide/provision-wo-cert.html). Two ways to give a device its identity: a claim certificate or a trusted user.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Provisioning devices without certificates](https://docs.aws.amazon.com/iot/latest/developerguide/provision-wo-cert.html) | AWS | Article | Free | ~8 min |
| [Device provisioning in Azure IoT Hub](https://learn.microsoft.com/en-us/azure/iot-dps/about-iot-dps) | Microsoft | Article | Free | ~9 min |

## Side channels and glitching

Power, timing, and electromagnetic leaks, fault injection.

**Start with this:** [Side-channel attack](https://en.wikipedia.org/wiki/Side-channel_attack). An overview of the ways hardware leaks: timing, power, electromagnetic fields and sound.

| Link | From | Type | Price | Time |
| --- | --- | --- | --- | --- |
| [Power analysis](https://en.wikipedia.org/wiki/Power_analysis) | Wikipedia | Article | Free | ~6 min |
| [Side-channel attack](https://en.wikipedia.org/wiki/Side-channel_attack) | Wikipedia | Article | Free | ~15 min |
