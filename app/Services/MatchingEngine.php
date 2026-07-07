<?php

namespace App\Services;

use App\Models\VolunteerProfile;
use App\Models\Opportunity;

class MatchingEngine
{
    const SKILL_WEIGHT        = 0.50;
    const AVAILABILITY_WEIGHT = 0.30;
    const LOCATION_WEIGHT     = 0.20;

    public function computeScore(VolunteerProfile $volunteer, Opportunity $opp): array
    {
        $skillScore        = $this->skillScore($volunteer, $opp);
        $availabilityScore = $this->availabilityScore($volunteer, $opp);
        $locationScore     = $this->locationScore($volunteer, $opp);

        $composite = round(
            ($skillScore        * self::SKILL_WEIGHT) +
            ($availabilityScore * self::AVAILABILITY_WEIGHT) +
            ($locationScore     * self::LOCATION_WEIGHT),
            2
        );

        return [
            'match_score'        => (int) round($composite * 100),
            'skill_score'        => $skillScore,
            'availability_score' => $availabilityScore,
            'location_score'     => $locationScore,
        ];
    }

    // TC-25: perfect skill match = 1.0
    // TC-26: partial match proportional
    // TC-27: no match = 0.0
    private function skillScore(VolunteerProfile $volunteer, Opportunity $opp): float
    {
        $required  = $opp->skills->pluck('id');
        $volunteer = $volunteer->skills->pluck('id');

        if ($required->isEmpty()) return 1.0;

        $overlap = $required->intersect($volunteer)->count();
        return round($overlap / $required->count(), 2);
    }

    // TC-22: exact location match = 1.0
    // TC-23: same country different location = 0.5
    // TC-24: different country = 0.0
    private function locationScore(VolunteerProfile $volunteer, Opportunity $opp): float
    {
        $vCountry  = strtolower(trim($volunteer->country ?? ''));
        $vLocation = strtolower(trim($volunteer->location ?? ''));
        $oCountry  = strtolower(trim($opp->country ?? ''));
        $oLocation = strtolower(trim($opp->location ?? ''));

        if ($vCountry === $oCountry && $vLocation === $oLocation) return 1.0;
        if ($vCountry === $oCountry) return 0.5;
        return 0.0;
    }

    // Availability: overlap between volunteer's available slots and opportunity schedule
    private function availabilityScore(VolunteerProfile $volunteer, Opportunity $opp): float
    {
        $vAvail = $volunteer->availability ?? [];
        $oppSch = $opp->schedule ?? [];

        if (empty($oppSch['days'])) return 1.0;

        $requiredDays = $oppSch['days'];
        $requiredSlots = $oppSch['slots'] ?? [];

        if (empty($requiredDays)) return 1.0;

        $matchCount = 0;
        foreach ($requiredDays as $day) {
            $volunteerSlots = $vAvail[$day] ?? [];
            foreach ($requiredSlots as $slot) {
                if (in_array($slot, $volunteerSlots)) {
                    $matchCount++;
                    break;
                }
            }
        }

        return round($matchCount / count($requiredDays), 2);
    }
}