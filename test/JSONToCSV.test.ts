import { describe, expect, it } from 'vitest'
import JSONToCSV from '../src/JSONToCSV'

describe('JSONToCSV', () => {
	it('should convert JSON array to CSV string', () => {
		const result = JSONToCSV([{ a: 1, b: 2 }], ['a', 'b'])

		expect(result).toContain('a,b')
		expect(result).toContain('"1"')
		expect(result).toContain('"2"')
	})

	it('should support custom delimiter', () => {
		const result = JSONToCSV([{ a: 1, b: 2 }], ['a', 'b'], ';')

		expect(result).toContain('a;b')
	})

	it('should handle missing values', () => {
		const result = JSONToCSV([{ a: 1 }, { b: 2 }], ['a', 'b'])

		expect(result).toContain('""')
	})

	it('should preserve falsy values 0 and false while treating null and undefined as empty', () => {
		expect(JSONToCSV([{ n: 0, b: false, s: '', u: undefined, nil: null }], ['n', 'b', 's', 'u', 'nil'])).toBe(
			'n,b,s,u,nil\n"0","false","","",""'
		)
	})

	it('should escape double quotes and keep delimiters and newlines inside quoted cells', () => {
		expect(JSONToCSV([{ name: 'test', value: '"quoted"' }], ['name', 'value'])).toBe(
			'name,value\n"test","""quoted"""'
		)
		expect(JSONToCSV([{ a: 'x,y', b: 'line1\nline2' }], ['a', 'b'])).toBe(
			'a,b\n"x,y","line1\nline2"'
		)
	})
})
