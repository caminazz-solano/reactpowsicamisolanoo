import assert from 'node:assert/strict'
import test from 'node:test'
import { getAppointmentTimesForDate, openingHours } from './powsi.js'

test('clinic hours distinguish weekdays from Saturday and Sunday', () => {
  assert.equal(openingHours.weekdays.hours, '9:00 - 19:00')
  assert.equal(openingHours.weekends.hours, '9:00 - 14:00')
  assert.equal(openingHours.weekends.label, 'Sáb-Dom')
})

test('weekday appointments include the 16:30 time slot', () => {
  assert.deepEqual(getAppointmentTimesForDate('2026-12-07'), ['09:00', '10:30', '12:00', '16:30'])
})

test('Saturday and Sunday do not offer a slot after the 14:00 closing time', () => {
  const weekendTimes = ['09:00', '10:30', '12:00']
  assert.deepEqual(getAppointmentTimesForDate('2026-12-12'), weekendTimes)
  assert.deepEqual(getAppointmentTimesForDate('2026-12-13'), weekendTimes)
})
