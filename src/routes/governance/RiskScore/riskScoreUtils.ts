import { FieldTypeFactor, RiskScoreCategory, RiskScoreConfig } from 'api-gen/api';
import orderBy from 'lodash.orderby';

export const MIN_VALUE = 0;
export const MAX_VALUE = 1000;
export const DEFAULT_MAX_RISK_VALUE = 1_000_000;

export const DEFAULT_VALUES: RiskScoreConfig = {
  coreProtectionFactors: {
    clearText: 0,
    pseudonymized: 0,
    transformed: 0,
  },
  lowCardinalityFactors: {
    clearText: 0,
    pseudonymized: 0,
    transformed: 0,
  },
  lowCardinalityFieldTags: [],
  pseudonymizedFieldBonus: {
    clearText: 0,
    pseudonymized: 0,
    transformed: 0,
  },
  categories: [
    {
      color: '#fff',
      minimumValue: 0,
      name: 'High',
      cumulativeThreshold: 0,
    },
    {
      color: '#fff',
      minimumValue: 0,
      name: 'Medium',
      cumulativeThreshold: 0,
    },
    {
      color: '#fff',
      minimumValue: 0,
      name: 'Low',
      cumulativeThreshold: 0,
    },
  ],
  fieldTypeRiskFactors: [
    {
      identifierValue: 0,
      identifiersFieldTags: [],
      name: FieldTypeFactor.Direct,
    },
    {
      identifierValue: 0,
      identifiersFieldTags: [],
      name: FieldTypeFactor.Quasi,
    },
    {
      identifierValue: 0,
      identifiersFieldTags: [],
      name: FieldTypeFactor.Indirect,
    },
    {
      identifierValue: 0,
      identifiersFieldTags: [],
      name: FieldTypeFactor.Categorical,
    },
  ],
};

export enum RISK_SCORE_TABS {
  RISK_FACTORS = 'riskFactors',
  RISK_CATEGORIES = 'riskCategories',
}

export interface CategoriesRangesArray {
  color: string;
  range: [number, number];
}

export const extractCategoriesRangesArray = (
  categories: RiskScoreCategory[],
  field: 'minimumValue' | 'cumulativeThreshold'
): CategoriesRangesArray[] => {
  const sortedCategories = orderBy(categories, [field], ['asc']);

  return sortedCategories.map((currentElement, i) => {
    const isLastElement = i === sortedCategories.length - 1;
    const secondRangeElement = isLastElement
      ? DEFAULT_MAX_RISK_VALUE
      : sortedCategories[i + 1][field] - 1;

    return {
      color: currentElement.color,
      range: [currentElement[field], secondRangeElement],
    };
  });
};

export const extractRiskCategoryRange = (
  categoriesRangesArray: CategoriesRangesArray[],
  toCheckValue: number
): CategoriesRangesArray | undefined => {
  return categoriesRangesArray.find(({ range }) => {
    const [min, max] = range;

    return toCheckValue >= min && toCheckValue <= max;
  });
};
