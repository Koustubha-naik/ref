# Scanning

[Ports →](ports.md){ .md-button }

## Target manager

Zsh helper to save and recall IPs — [script](https://raw.githubusercontent.com/Koustubha-naik/Random-scripts/refs/heads/main/target-manager.zsh)

```bash
curl -fsSL https://raw.githubusercontent.com/Koustubha-naik/Random-scripts/refs/heads/main/target-manager.zsh -o ~/.target-manager.zsh
echo 'source ~/.target-manager.zsh' >> ~/.zshrc
source ~/.zshrc
```

`set-target IP 10.10.10.10` / `target` / `untarget all` / `untarget IP`

## RustScan

```bash
rustscan -a $IP -b 1500 -t 2000 --ulimit 5000 | tee rust.log
```

```bash
nmap -p$(grep -oP 'Open \K[\d.]+:\d+' rust.log | cut -d: -f2 | sort -un | paste -sd,) -sC -sV -oN rust-services.log $IP
```

## Nmap

```bash
nmap -p- -T4 --min-rate 10000 -oN quick.log $IP
```

```bash
nmap -p$(awk '/open/{print $1}' quick.log | cut -d'/' -f1 | sort -un | paste -sd,) -sC -sV -oN services.log $IP
```

```bash
sudo nmap -sU --top-ports 100 -oN udp.log $IP
```

```bash
nmap -p- -A -T3 -oN thorough.log $IP
```
