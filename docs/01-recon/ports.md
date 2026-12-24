# Ports

<div class="ports" markdown>

<section markdown>

## [Files](02-files.md)

| Port | Service |
|---|---|
| 21 | :material-folder-arrow-up-down: FTP |
| 69 (UDP) | :material-upload-network-outline: TFTP |
| 111 | :material-lan-connect: RPCbind |
| 139, 445 | :material-folder-network: SMB |
| 873 | :material-folder-sync: Rsync |
| 2049 | :material-folder-table: NFS |

</section>

<section markdown>

## [Remote](03-remote.md)

| Port | Service |
|---|---|
| 22 | :material-console-network: SSH |
| 23 | :material-console: Telnet |
| 512-514 | :material-console: R-services |
| 3389 | :material-remote-desktop: RDP |
| 5900 | :material-monitor-eye: VNC |
| 5985, 5986 | :material-powershell: WinRM |

</section>

<section markdown>

## [Web](../02-web/01-discovery.md)

| Port | Service |
|---|---|
| 80, 443 | :material-web: HTTP, HTTPS |
| 3000, 5000, 8000, 8888 | :material-code-braces: Development web apps |
| 8009 | :material-cat: Tomcat AJP |
| 8080, 8443 | :material-cat: Tomcat, Jenkins, proxies |
| 10000 | :simple-webmin: Webmin |

</section>

<section markdown>

## [Active Directory](../06-active-directory/enum-bloodhound.md)

| Port | Service |
|---|---|
| 88 | :material-shield-key: Kerberos |
| 135, 593 | :material-microsoft-windows: Windows RPC |
| 389, 636 | :material-file-tree: LDAP, LDAPS |
| 464 | :material-key-change: Kerberos password change |
| 3268, 3269 | :material-earth: Global Catalog |
| 9389 | :material-server-network: AD Web Services |

</section>

<section markdown>

## [Network](04-network.md)

| Port | Service |
|---|---|
| 25, 465, 587 | :material-email-arrow-right-outline: SMTP |
| 53 | :material-dns: DNS |
| 110, 995 | :material-inbox-arrow-down: POP3 |
| 143, 993 | :material-email-outline: IMAP |
| 161 (UDP) | :material-chart-line: SNMP |
| 500 (UDP) | :material-vpn: IPsec VPN (IKE) |
| 623 (UDP) | :material-chip: IPMI |

</section>

<section markdown>

## [Databases](05-db.md)

| Port | Service |
|---|---|
| 1433 | :material-database: MSSQL |
| 1521 | :material-database: Oracle |
| 3306 | :material-dolphin: MySQL |
| 5432 | :material-elephant: PostgreSQL |
| 6379 | :simple-redis: Redis |
| 9200 | :simple-elasticsearch: Elasticsearch |
| 11211 | :material-memory: Memcached |
| 27017 | :simple-mongodb: MongoDB |

</section>

</div>
