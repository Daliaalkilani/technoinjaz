# Windows in the AI Era: What Changed and What You Actually Need

**Windows in the AI era is an operating system that runs some intelligent tasks on your device and sends heavier ones to the cloud.** The main change is not the Copilot button. It is a dedicated processor for these tasks, the **NPU**, next to the CPU and the GPU.

This guide explains the differences and helps you decide whether you or your company really need new machines.

## What Is an NPU and Why Was It Added?

A neural processing unit is a chip designed for the maths behind AI models. It does that work with less power than a CPU or GPU, so the battery lasts longer.

| Processor | Good at | Example |
|---|---|---|
| CPU | General, varied tasks | Running programs and managing files |
| GPU | Heavy parallel computation | Games, image generation, model training |
| NPU | Running an AI model for a long time on little power | Noise removal and live translation in a meeting |

## What Is a Copilot+ PC?

It is a class of Windows 11 hardware with an NPU that performs more than **40 trillion operations per second (40 TOPS)** [1]. It started with Snapdragon X processors, and the AMD Ryzen AI 300 and Intel Core Ultra 200V series joined later.

![Two Microsoft Surface computers on a shop display](/images/articles/body/windows-ai-npu-copilot-guide-1.webp "Surface devices in a shop in 2018, before Copilot+ PCs existed: the name is not enough, so check the NPU specification before buying — Source: Donald Trung, Wikimedia Commons, CC BY-SA 4.0")

Mind the name. Having Copilot on a computer does not make it a Copilot+ PC. The first is an assistant that works on ordinary machines, and the second is a hardware specification.

## Local or Cloud AI: What Is the Difference for You?

| Question | Local, on the device | Cloud |
|---|---|---|
| Does it need the internet? | No, once the model is downloaded | Yes |
| Where is data processed? | On the device | On the provider's servers |
| Model size | Small and medium | Very large |
| Cost | Part of the device price | Subscription or pay per use |

![Rows of servers in a server room](/images/articles/body/windows-ai-npu-copilot-guide-2.webp "A server room: heavy tasks still run in data centres far from your device — Source: The National Archives (UK), Wikimedia Commons, CC BY 3.0")

Local processing helps when the connection is weak or the files are sensitive. The cloud is better for complex analysis and long texts. Most practical systems combine both.

## What Does This Mean for Windows Developers?

Microsoft groups its local tools under **Microsoft Foundry on Windows** [2], with three paths:

- **Windows AI APIs:** ready features such as reading text in images and describing a picture, most of which need a Copilot+ PC.
- **Foundry Local:** language models and speech-to-text on Windows 10 and later.
- **Windows ML:** for running your own ONNX model. The system picks a suitable accelerator, NPU or GPU, and the CPU remains the fallback [3].

An accounting or archiving program can therefore read a scanned invoice on the device itself without uploading it to an outside service. To compare ready-made and custom programs, read [this guide](/en/articles/custom-vs-ready-accounting).

## Is Recall Safe for Privacy?

Recall saves snapshots of your screen so you can search them later. It drew criticism when announced, and Microsoft then changed how it works. According to the current support page [4]:

- It is **off by default**, and each user has to turn it on.
- Snapshots are stored encrypted on the device and are not sent to Microsoft.
- Opening them requires Windows Hello.
- Filtering of passwords, card numbers and ID numbers is on by default, and you can exclude apps and sites.

On a work computer that holds customer data, make this a company decision, not an individual one.

## AI Agents Inside Windows: Proceed with Care

Microsoft is testing an "agent workspace" where an AI agent carries out tasks on your files under a separate account with scoped permissions. The feature is experimental and off by default, and only an administrator can enable it [5].

The same page warns about **prompt injection**: malicious text inside a document can push the agent to do something you did not ask for, such as leaking data. Do not enable it on a machine with important files until it matures. Our article on the [MCP protocol](/en/articles/model-context-protocol-mcp) explains how agents connect to tools and why permissions matter.

## Does Your Company Need New PCs?

Ask these questions before buying:

1. Which specific task will improve? If it is only writing and search, your current PC with a cloud service may be enough.
2. Do your older programs run on Arm processors? Test them, especially printer and specialised hardware software.
3. Does the type of data you hold rule out sending it abroad? Local processing is worth more here.
4. Are memory and storage enough for the next few years?
5. Who sets the AI usage policy and trains staff on it?

Training may matter more than hardware. We collected practical steps in [training employees on a new system](/en/articles/train-employees-new-system).

If you want a Windows program or internal system that uses these capabilities for a company in Saudi Arabia, the Gulf or Syria, Techno Enjaz can help through its [custom software](/en/services/custom-software) service to decide what runs locally and what runs in the cloud.

*Cover image — Source: DigitalIceAge, Wikimedia Commons, CC BY 4.0.*

## References

1. Microsoft Learn — Copilot+ PCs developer guide  
   https://learn.microsoft.com/en-us/windows/ai/npu-devices/

2. Microsoft Learn — Use local AI with Microsoft Foundry on Windows  
   https://learn.microsoft.com/en-us/windows/ai/overview

3. Microsoft Learn — What is Windows ML?  
   https://learn.microsoft.com/en-us/windows/ai/new-windows-ml/overview

4. Microsoft Support — Privacy and control over your Recall experience  
   https://support.microsoft.com/en-us/windows/privacy/privacy-and-control-over-your-recall-experience

5. Microsoft Support — Experimental Agentic Features  
   https://support.microsoft.com/en-us/windows/ai/ai-features/experimental-agentic-features
