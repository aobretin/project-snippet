import { createIntl } from 'react-intl';
import { EvaluationsScore } from 'api-gen';

import { messages } from './messages';
import { intlSettings } from 'locale/intlSettings';

const COLORS = {
  red: '#e9453b',
  orange: '#fc8800',
  green: '#10b753',
};

const intl = createIntl(intlSettings);

export type TProgressScore = {
  score: number | null;
  color: string;
  message: string;
};

export type TCardScore = {
  score: number | null;
  color: string;
};

export type TReconstructionRisks = null | Array<{
  threshold: number;
  score: number | null;
  color: string;
}>;

export type TViewScore = {
  privacy: TProgressScore;
  utility: TProgressScore;
  inference: TCardScore;
  linkability: TCardScore;
  singlingOut: TCardScore;
  reconstructionRisks: TReconstructionRisks;
};

function calculateReconstructionRisks(score: EvaluationsScore | undefined): TReconstructionRisks {
  if (
    !score?.privacy?.summaryReconstructionThresholds ||
    !score?.privacy?.summaryReconstructionRisks
  )
    return null;
  if (
    score.privacy.summaryReconstructionThresholds.length !==
    score.privacy.summaryReconstructionRisks.length
  )
    throw new Error('reconstruction thresholds mismatch');
  const result: TReconstructionRisks = [];
  for (let i = 0; i < score.privacy.summaryReconstructionThresholds.length; i++) {
    result.push({
      threshold: Math.round(score.privacy.summaryReconstructionThresholds[i] * 100),
      score: roundToClosestEven(score.privacy.summaryReconstructionRisks[i].score),
      color: getPrivacyRiskColor(score.privacy.summaryReconstructionRisks[i].score),
    });
  }
  return result;
}

const getUtilityMessage = (utilityScore: number | null): string => {
  if (utilityScore === null) return intl.formatMessage(messages.errorScoreMessage);
  if (utilityScore < 50) return intl.formatMessage(messages.poorScoreMessage);
  if (utilityScore < 70) return intl.formatMessage(messages.averageScoreMessage);
  if (utilityScore < 80) return intl.formatMessage(messages.moderateScoreMessage);
  if (utilityScore < 90) return intl.formatMessage(messages.goodScoreMessage);
  return intl.formatMessage(messages.excellentScoreMessage);
};

const getUtilityColor = (utilityScore: number | null): string => {
  if (utilityScore === null) return COLORS.red;
  if (utilityScore < 50) return COLORS.red;
  if (utilityScore < 80) return COLORS.orange;
  return COLORS.green;
};

const getPrivacyMessage = (privacyScore: number | null): string => {
  if (privacyScore === null) return '';
  if (privacyScore < 80) return intl.formatMessage(messages.normalScoreMessage);
  if (privacyScore < 90) return intl.formatMessage(messages.goodScoreMessage);
  if (privacyScore < 95) return intl.formatMessage(messages.veryGoodScoreMessage);
  return intl.formatMessage(messages.excellentScoreMessage);
};

export const getPrivacyRiskColor = (privacyScore: number | null): string => {
  if (privacyScore === null) return COLORS.red;
  if (privacyScore < 80) return COLORS.orange;
  return COLORS.green;
};

const e = 1e-8; // Allow for rounding errors in decimalPart

const roundToClosestEven = (value: number | undefined): number | null => {
  if (value === undefined) return null;
  const floor = Math.floor(value);
  const decimalPart = value - floor;
  const needBankingRounding = decimalPart > 0.5 - e && decimalPart < 0.5 + e;
  return needBankingRounding ? (floor % 2 === 0 ? floor : floor + 1) : Math.round(value);
};

export const convertScores = (scores: EvaluationsScore | undefined): TViewScore => {
  const utilityScore: number | null = roundToClosestEven(scores?.utility?.score);
  const inferenceScore: number | null = roundToClosestEven(scores?.privacy?.inference?.score);
  const linkabilityScore: number | null = roundToClosestEven(scores?.privacy?.linkability?.score);
  const singlingOutScore: number | null = roundToClosestEven(scores?.privacy?.singlingOut?.score);
  const privacyScore = scores?.privacy?.score ? roundToClosestEven(scores.privacy.score) : null;

  return {
    privacy: {
      score: privacyScore,
      message: getPrivacyMessage(privacyScore),
      color: getPrivacyRiskColor(privacyScore),
    },
    utility: {
      score: utilityScore,
      message: getUtilityMessage(utilityScore),
      color: getUtilityColor(utilityScore),
    },
    inference: {
      score: inferenceScore,
      color: getPrivacyRiskColor(inferenceScore),
    },
    linkability: {
      score: linkabilityScore,
      color: getPrivacyRiskColor(linkabilityScore),
    },
    singlingOut: {
      score: singlingOutScore,
      color: getPrivacyRiskColor(singlingOutScore),
    },
    reconstructionRisks: calculateReconstructionRisks(scores),
  };
};
