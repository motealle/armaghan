import {it,expect} from 'vitest'
import {phoneIdentifier,loginIdentifier} from './simpleLogin'
it('accepts local IQ/IR numbers and all three digit scripts, retains username/email compatibility',()=>{
 expect(phoneIdentifier('٠٧٧٠ ١٢٣ ٤٥٦٧','+964')).toBe('+9647701234567')
 expect(phoneIdentifier('۰۹۱۲۱۲۳۴۵۶۷','+98')).toBe('+989121234567')
 expect(phoneIdentifier('009647701234567','+98')).toBe('+9647701234567')
 expect(phoneIdentifier('+96407701234567','+964')).toBe('+9647701234567')
 expect(phoneIdentifier('shop1','+964')).toBe('shop1')
 expect(phoneIdentifier('a@example.test','+964')).toBe('a@example.test')
})

it('passes email and numeric usernames through and normalizes phone sign-in',()=>{
 expect(loginIdentifier(' customer@example.test ','+964')).toBe('customer@example.test')
 expect(loginIdentifier('123456','+964')).toBe('123456')
 expect(loginIdentifier('٠٧٧٠١٢٣٤٥٦٧','+964')).toBe('+9647701234567')
 expect(loginIdentifier('+989121234567','+964')).toBe('+989121234567')
})
