import os
import platform
import psutil
# pyrefly: ignore [missing-import]
import torch

def get_system_hardware_info() -> dict:
    cuda_available = torch.cuda.is_available()
    device_name = "CPU"
    device_count = 0
    cuda_version = None
    vram_total_mb = None
    vram_used_mb = None

    if cuda_available:
        try:
            device_count = torch.cuda.device_count()
            device_name = torch.cuda.get_device_name(0)
            cuda_version = torch.version.cuda
            
            # Get VRAM info if available
            vram_total_bytes = torch.cuda.get_device_properties(0).total_memory
            vram_total_mb = round(vram_total_bytes / (1024 * 1024), 2)
            vram_used_bytes = torch.cuda.memory_allocated(0)
            vram_used_mb = round(vram_used_bytes / (1024 * 1024), 2)
        except Exception:
            pass

    # RAM info
    ram = psutil.virtual_memory()
    ram_total_gb = round(ram.total / (1024 ** 3), 2)
    ram_used_gb = round(ram.used / (1024 ** 3), 2)
    ram_usage_percent = ram.percent

    # CPU info
    cpu_cores = psutil.cpu_count(logical=True) or os.cpu_count() or 4

    return {
        "os_name": f"{platform.system()} {platform.release()}",
        "python_version": platform.python_version(),
        "pytorch_version": torch.__version__,
        "cuda_available": cuda_available,
        "cuda_version": cuda_version,
        "device_name": device_name,
        "device_count": device_count,
        "vram_total_mb": vram_total_mb,
        "vram_used_mb": vram_used_mb,
        "cpu_cores": cpu_cores,
        "ram_total_gb": ram_total_gb,
        "ram_used_gb": ram_used_gb,
        "ram_usage_percent": ram_usage_percent,
        "status": "OPERATIONAL"
    }

def get_optimal_device() -> str:
    if torch.cuda.is_available():
        return "cuda"
    return "cpu"
