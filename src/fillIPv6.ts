/**
 * Read full IPv6 - expand compressed IPv6 notation to full form
 *
 * @example
 * ```js
 * // Basic usage
 * fillIPv6('2409:8005:800::2')
 * // '2409:8005:0800:0000:0000:0000:0000:0002'
 *
 * // With hex digits
 * fillIPv6('2409:8005:800::1c')
 * // '2409:8005:0800:0000:0000:0000:0000:001c'
 *
 * // Loopback address
 * fillIPv6('::1')
 * // '0000:0000:0000:0000:0000:0000:0000:0001'
 *
 * // All zeros
 * fillIPv6('::')
 * // '0000:0000:0000:0000:0000:0000:0000:0000'
 * ```
 * @since 2.2.2
 * @param ip - IPv6 address string
 * @returns - full IPv6 string with all groups expanded
 */
function fillIPv6(ip: string): string {
	let normalized = ip
	const ipv4Match = /:(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip)
	if (ipv4Match) {
		const rawOctets = ipv4Match.slice(1)
		const octets = rawOctets.map(Number)
		const isValidIPv4 = rawOctets.every(
			(raw, idx) =>
				(raw === '0' || !raw.startsWith('0')) && octets[idx] >= 0 && octets[idx] <= 255
		)
		if (isValidIPv4) {
			const hi = ((octets[0] << 8) | octets[1]).toString(16).padStart(4, '0')
			const lo = ((octets[2] << 8) | octets[3]).toString(16).padStart(4, '0')
			normalized = `${ip.slice(0, ipv4Match.index)}:${hi}:${lo}`
		}
	}

	return normalized
		.replace(/\w+/g, a => `000${a}`.slice(-4))
		.replace(/(\w*)::(\w*)/, (_a, b, c) => {
			const colonCount = normalized.match(/:/g)?.length ?? 0
			let dotLen = Math.max(0, 8 - colonCount),
				str = ':'

			while (dotLen--) {
				str += '0000:'
			}

			return (b || '0000') + str + (c || '0000')
		})
}

export default fillIPv6
