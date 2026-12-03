import { useCallback, useState } from 'react';
import useSlots from './useSlots';
import {
  WEEK_LENGTH,
  addDays,
  buildWeek,
  startOfWeekIso,
  todayIso,
} from '../../shared/utils/dates';
import useDoctorsBySpecialty from '../../shared/hooks/useDoctorsBySpecialty';
import useSpecialtyOptions from '../../shared/hooks/useSpecialtyOptions';

const currentWeekStart = () => startOfWeekIso(todayIso());

function useBookingSelection({ onChange } = {}) {
  const [specialtyId, setSpecialtyId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [from, setFrom] = useState(currentWeekStart);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const specialties = useSpecialtyOptions();
  const doctors = useDoctorsBySpecialty(specialtyId);
  const doctor = doctors.doctors.find((option) => option.id === doctorId);
  const to = addDays(from, WEEK_LENGTH - 1);
  const slots = useSlots(doctor ? doctorId : '', from, to);

  const resetSlot = () => {
    setSelectedSlot(null);
    onChange?.();
  };

  const changeSpecialty = (value) => {
    setSpecialtyId(value);
    setDoctorId('');
    setFrom(currentWeekStart());
    resetSlot();
  };

  const changeDoctor = (value) => {
    setDoctorId(value);
    setFrom(currentWeekStart());
    resetSlot();
  };

  const moveWeek = (direction) => {
    setFrom((current) => addDays(current, direction * WEEK_LENGTH));
    resetSlot();
  };

  const selectSlot = (slot) => {
    setSelectedSlot(slot);
    onChange?.();
  };

  const clearSlot = useCallback(() => setSelectedSlot(null), []);

  return {
    specialties,
    doctors,
    doctor,
    specialtyId,
    doctorId,
    from,
    days: buildWeek(from),
    canGoBack: from > currentWeekStart(),
    slots,
    selectedSlot,
    changeSpecialty,
    changeDoctor,
    moveWeek,
    selectSlot,
    clearSlot,
  };
}

export default useBookingSelection;
