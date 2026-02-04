import * as React from 'react';
import { useState } from 'react';
import { FormattedMessage, MessageDescriptor, useIntl } from 'react-intl';
import { useFormContext } from 'react-hook-form';
import { Tooltip } from '@material-tailwind/react';
import { QuestionMarkCircleIcon } from '@heroicons/react/20/solid';
import { FieldTypeFactor, FieldTypeRiskFactor, RiskScoreConfig } from 'api-gen/api';
import { boxShadowClass } from 'styles/reusable';

import Input from 'components/Input/Input';
import Switch from 'components/Switch/Switch';

import { MAX_K_ANONYMITY_THRESHOLD_VALUE } from '../KAnonymityRulesTab/KAnonymityRules';
import {
  MAX_VALUE,
  MIN_VALUE,
  extractCategoriesRangesArray,
  extractRiskCategoryRange,
} from './riskScoreUtils';
import { messages } from './messages';

enum RISK_SCORE_ROW_CASES {
  DIRECT_QUASI_OFF = 'DIRECT_QUASI_OFF',
  QUASI_K = 'QUASI_K',
  INDIRECT = 'INDIRECT',
  CATEGORICAL_ATTRIBUTE = 'CATEGORICAL_ATTRIBUTE',
}

type ShowInTable = {
  lowCardinalityFactors: boolean;
  pseudonymizedFieldBonus: boolean;
};

export const DEFAULT_CELL_FALLBACK_COLOR = '#fff';
export const DEFAULT_HYPOTHETICAL_VALUE = 5;

const calculateCorrectValue = (
  coreValue: number,
  lowCardinalityValue: number,
  pseudoValue: number,
  showValueInTable: ShowInTable
): number => {
  const finalLowCardinalityValue = showValueInTable.lowCardinalityFactors
    ? Math.max(lowCardinalityValue, 0)
    : 0;
  const finalPseudoValue = showValueInTable.pseudonymizedFieldBonus ? Math.max(pseudoValue, 0) : 0;

  return Math.max(Math.max(coreValue, 0) + finalLowCardinalityValue - finalPseudoValue, 0);
};

const ensureNoAbsurdValue = (cellValue: number | string): string => {
  let checkedValue: number;

  const numberCellValue = parseFloat(cellValue as string);

  if (numberCellValue < MIN_VALUE) {
    checkedValue = MIN_VALUE;
  } else if (numberCellValue > MAX_VALUE * MAX_VALUE) {
    checkedValue = MAX_VALUE * MAX_VALUE;
  } else {
    checkedValue = numberCellValue;
  }

  return /^[+-]?\d+(\.\d+)?$/.test(checkedValue?.toString())
    ? (checkedValue % 1 === 0 ? checkedValue : checkedValue?.toFixed(2))?.toString()
    : '0';
};

const findRiskScoreFieldType = (
  type: FieldTypeFactor,
  fieldTypes: FieldTypeRiskFactor[]
): FieldTypeRiskFactor => {
  return fieldTypes.find((fieldType) => fieldType.name === type)!;
};

const TABLE_PADDING = 'p-3';

export default function RiskScoreTable() {
  const intl = useIntl();
  const { watch } = useFormContext<RiskScoreConfig>();

  const [hypotheticalThreshold, setHypotheticalThreshold] = useState<number>(
    DEFAULT_HYPOTHETICAL_VALUE
  );
  const [showValueInTable, setShowValueInTable] = useState<ShowInTable>({
    lowCardinalityFactors: false,
    pseudonymizedFieldBonus: false,
  });

  const [
    { clearText: coreClearText, pseudonymized: corePseudonymized, transformed: coreTransformed },
    {
      clearText: lowCardinalityClearText,
      pseudonymized: lowCardinalityPseudonymized,
      transformed: lowCardinalityTransformed,
    },
    {
      clearText: pseudonymizedFieldBonusClearText,
      pseudonymized: pseudonymizedFieldBonusPseudonymized,
      transformed: pseudonymizedFieldBonusTransformed,
    },
    fieldTypeRiskFactors,
    categories,
  ] = watch([
    'coreProtectionFactors',
    'lowCardinalityFactors',
    'pseudonymizedFieldBonus',
    'fieldTypeRiskFactors',
    'categories',
  ]);

  const directIdentifierValue = findRiskScoreFieldType(
    FieldTypeFactor.Direct,
    fieldTypeRiskFactors
  ).identifierValue;
  const quasiIdentifierValue = findRiskScoreFieldType(
    FieldTypeFactor.Quasi,
    fieldTypeRiskFactors
  ).identifierValue;
  const indirectIdentifierValue = findRiskScoreFieldType(
    FieldTypeFactor.Indirect,
    fieldTypeRiskFactors
  ).identifierValue;
  const categoricalAttributeIdentifierValue = findRiskScoreFieldType(
    FieldTypeFactor.Categorical,
    fieldTypeRiskFactors
  ).identifierValue;

  const categoriesRangesArray = extractCategoriesRangesArray(categories, 'minimumValue');

  const finalPseudonymizedValue = calculateCorrectValue(
    corePseudonymized,
    lowCardinalityPseudonymized,
    pseudonymizedFieldBonusPseudonymized,
    showValueInTable
  );
  const finalTransformedValue = calculateCorrectValue(
    coreTransformed,
    lowCardinalityTransformed,
    pseudonymizedFieldBonusTransformed,
    showValueInTable
  );
  const finalClearTextValue = calculateCorrectValue(
    coreClearText,
    lowCardinalityClearText,
    pseudonymizedFieldBonusClearText,
    showValueInTable
  );

  const coreRiskValues = [finalPseudonymizedValue, finalTransformedValue, finalClearTextValue];

  const getTableCellColorByRisk = (cellValue: number): string => {
    const color = extractRiskCategoryRange(categoriesRangesArray, cellValue)?.color;

    return color ?? DEFAULT_CELL_FALLBACK_COLOR;
  };

  const prefixFormulas = {
    [RISK_SCORE_ROW_CASES.DIRECT_QUASI_OFF]: directIdentifierValue,
    [RISK_SCORE_ROW_CASES.QUASI_K]: quasiIdentifierValue / hypotheticalThreshold,
    [RISK_SCORE_ROW_CASES.INDIRECT]: indirectIdentifierValue,
    [RISK_SCORE_ROW_CASES.CATEGORICAL_ATTRIBUTE]: categoricalAttributeIdentifierValue,
  };

  const generateValueRows = (rowCase: RISK_SCORE_ROW_CASES) => {
    return coreRiskValues.map((v) => {
      return prefixFormulas[rowCase] * v;
    });
  };

  const renderValueTableCellByRisk = (rowCase: RISK_SCORE_ROW_CASES, rowSpan?: number) => {
    return generateValueRows(rowCase).map((cellValue, i) => {
      const finalCellValue = Math.max(cellValue, 0);
      const cellColor = getTableCellColorByRisk(finalCellValue);

      return (
        <td
          className={`${TABLE_PADDING} text-[14px] font-normal text-black text-center border border-primary-gray-100`}
          style={{ background: cellColor }}
          key={`${rowCase}-${i}`}
          rowSpan={rowSpan}
        >
          {ensureNoAbsurdValue(finalCellValue)}
        </td>
      );
    });
  };

  const renderHelperTooltipLine = (message: MessageDescriptor, lineValue: number) => (
    <p className="m-0">
      <FormattedMessage
        {...message}
        values={{
          span: (msg: string) => <span className="text-primary-blue-600">{msg}</span>,
          v: ensureNoAbsurdValue(lineValue),
        }}
      />
    </p>
  );

  const renderHelperTooltip = (
    baseValue: number,
    lowCardValue: number,
    namePseudoValue: number
  ) => {
    const finalTotalValue = calculateCorrectValue(
      baseValue,
      lowCardValue,
      namePseudoValue,
      showValueInTable
    );

    return (
      <Tooltip
        className={`bg-white border border-primary-gray-100 min-w-[250px] font-bold text-black text-[14px] ${boxShadowClass}`}
        placement="bottom-right"
        content={
          <div className="bg-white">
            <p className="uppecase mb-4 text-[12px]">
              <FormattedMessage {...messages.howItsDoneLabel} />
            </p>
            <div>
              {renderHelperTooltipLine(messages.tooltipBaseValue, baseValue)}
              {showValueInTable.lowCardinalityFactors &&
                renderHelperTooltipLine(messages.tooltipLowCardValue, lowCardValue)}
              {showValueInTable.pseudonymizedFieldBonus &&
                renderHelperTooltipLine(messages.tooltipPseudoValue, namePseudoValue)}
              <div className="h-[1px] w-full bg-primary-gray-100 mt-2 mb-2" />
              {renderHelperTooltipLine(messages.tooltipTotalValue, finalTotalValue)}
            </div>
          </div>
        }
      >
        <span className="ml-2 cursor-pointer">
          <QuestionMarkCircleIcon className="h-5 w-5" strokeWidth={2} />
        </span>
      </Tooltip>
    );
  };

  const renderTableHeader = () => (
    <thead>
      <tr>
        <th className={TABLE_PADDING} colSpan={2} />
        <th
          className={`${TABLE_PADDING} uppercase text-center border border-primary-gray-100`}
          colSpan={3}
        >
          <FormattedMessage {...messages.protectionRiskFactorHeader} />
        </th>
      </tr>
      <tr>
        <th
          className={`${TABLE_PADDING} uppercase border border-primary-gray-100 border-r-0`}
          rowSpan={2}
        >
          <FormattedMessage {...messages.fieldTypeRiskFactorHeader} />
        </th>
        <th
          className={`${TABLE_PADDING} text-center border border-primary-gray-100 border-l-0`}
          rowSpan={2}
        />
        <th className={`${TABLE_PADDING} border border-primary-gray-100`}>
          <div className="flex items-center justify-center">
            <span className="uppercase">
              <FormattedMessage {...messages.pseudonymizationHeader} />
            </span>
            {renderHelperTooltip(
              corePseudonymized,
              lowCardinalityPseudonymized,
              pseudonymizedFieldBonusPseudonymized
            )}
          </div>
        </th>
        <th className={`${TABLE_PADDING} border border-primary-gray-100`}>
          <div className="flex items-center justify-center">
            <span className="uppercase">
              <FormattedMessage {...messages.dataTransformationHeader} />
            </span>
            {renderHelperTooltip(
              coreTransformed,
              lowCardinalityTransformed,
              pseudonymizedFieldBonusTransformed
            )}
          </div>
        </th>
        <th className={`${TABLE_PADDING} border border-primary-gray-100`}>
          <div className="flex items-center justify-center">
            <span className="uppercase">
              <FormattedMessage {...messages.clearTextHeader} />
            </span>
            {renderHelperTooltip(
              coreClearText,
              lowCardinalityClearText,
              pseudonymizedFieldBonusClearText
            )}
          </div>
        </th>
      </tr>
      <tr>
        <th className={`${TABLE_PADDING} text-center border border-primary-gray-100`}>
          {ensureNoAbsurdValue(finalPseudonymizedValue)}
        </th>
        <th className={`${TABLE_PADDING} text-center border border-primary-gray-100`}>
          {ensureNoAbsurdValue(finalTransformedValue)}
        </th>
        <th className={`${TABLE_PADDING} text-center border border-primary-gray-100`}>
          {ensureNoAbsurdValue(finalClearTextValue)}
        </th>
      </tr>
    </thead>
  );

  const renderTableBody = () => (
    <tbody>
      <tr>
        <td
          className={`${TABLE_PADDING} font-bold uppercase bg-primary-gray-600 text-white border border-primary-gray-100`}
        >
          <FormattedMessage {...messages.directIdentifierLabel} />
        </td>
        <td
          className={`${TABLE_PADDING} font-bold text-center border border-primary-gray-100`}
          rowSpan={2}
        >
          {ensureNoAbsurdValue(directIdentifierValue)}
        </td>
        {renderValueTableCellByRisk(RISK_SCORE_ROW_CASES.DIRECT_QUASI_OFF, 2)}
      </tr>

      <tr>
        <td
          className={`${TABLE_PADDING} font-bold uppercase bg-primary-gray-600 text-white border border-primary-gray-100`}
        >
          <FormattedMessage {...messages.quasiOffLabel} />
        </td>
      </tr>

      <tr>
        <td
          className={`${TABLE_PADDING} font-bold uppercase bg-primary-gray-600 text-white border border-primary-gray-100`}
        >
          <FormattedMessage
            {...messages.quasiOnKLabel}
            values={{
              quasi: ensureNoAbsurdValue(quasiIdentifierValue),
              k: ensureNoAbsurdValue(hypotheticalThreshold),
            }}
          />
        </td>
        <td className={`${TABLE_PADDING} font-bold text-center border border-primary-gray-100`}>
          {ensureNoAbsurdValue(quasiIdentifierValue / hypotheticalThreshold)}
        </td>
        {renderValueTableCellByRisk(RISK_SCORE_ROW_CASES.QUASI_K)}
      </tr>

      <tr>
        <td
          className={`${TABLE_PADDING}  font-bold uppercase bg-primary-gray-600 text-white border border-primary-gray-100`}
        >
          <FormattedMessage {...messages.indirectIdentifierLabel} />
        </td>
        <td className={`${TABLE_PADDING} font-bold text-center border border-primary-gray-100`}>
          {ensureNoAbsurdValue(indirectIdentifierValue)}
        </td>
        {renderValueTableCellByRisk(RISK_SCORE_ROW_CASES.INDIRECT)}
      </tr>

      <tr>
        <td
          className={`${TABLE_PADDING} font-bold uppercase bg-primary-gray-600 text-white border border-primary-gray-100`}
        >
          <FormattedMessage {...messages.categoricalAttributeIdentifierLabel} />
        </td>
        <td className={`${TABLE_PADDING} font-bold text-center border border-primary-gray-100`}>
          {ensureNoAbsurdValue(categoricalAttributeIdentifierValue)}
        </td>
        {renderValueTableCellByRisk(RISK_SCORE_ROW_CASES.CATEGORICAL_ATTRIBUTE)}
      </tr>
    </tbody>
  );

  return (
    <div className="flex mb-4 max-w-[1400px] m-10">
      <div className="w-full mt-[45px] max-w-[35%] min-w-max table-auto text-left border border-primary-gray-100">
        <table className="w-full table-auto text-[12px]">
          <thead>
            <tr>
              <th className={`${TABLE_PADDING} uppercase border-b border-primary-gray-100`}>
                <FormattedMessage {...messages.showScenarioInTableHeader} />
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={'p-6 pb-0'}>
                <Switch
                  label={intl.formatMessage(messages.showInTableBaselineLabel)}
                  checked
                  disabled
                />
              </td>
            </tr>
            <tr>
              <td className={'p-6 pb-0'}>
                <Switch
                  label={intl.formatMessage(messages.showInTableLowCardinalityLabel)}
                  checked={showValueInTable.lowCardinalityFactors}
                  onChange={(e) => {
                    setShowValueInTable((showInTableOptions: ShowInTable) => ({
                      ...showInTableOptions,
                      lowCardinalityFactors: e.target.checked,
                    }));
                  }}
                />
              </td>
            </tr>
            <tr>
              <td className={'p-6 pb-0'}>
                <Switch
                  label={intl.formatMessage(messages.showInTableFieldNamePseudo)}
                  checked={showValueInTable.pseudonymizedFieldBonus}
                  onChange={(e) => {
                    setShowValueInTable((showInTableOptions: ShowInTable) => ({
                      ...showInTableOptions,
                      pseudonymizedFieldBonus: e.target.checked,
                    }));
                  }}
                />
              </td>
            </tr>
            <tr>
              <td className={'p-6 pb-0'}>
                <div className="w-max mt-4">
                  <Input
                    name="hypoteticalThreshold"
                    value={hypotheticalThreshold}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      const newValue = parseInt(e.target.value);

                      if (
                        newValue &&
                        (newValue < 1 || newValue > MAX_K_ANONYMITY_THRESHOLD_VALUE)
                      ) {
                        setHypotheticalThreshold(DEFAULT_HYPOTHETICAL_VALUE);
                      } else {
                        setHypotheticalThreshold(newValue);
                      }
                    }}
                    label={intl.formatMessage(messages.hypotheticalThresholdLabel)}
                    type="number"
                    min="1"
                    onBlur={(e) => {
                      if (!e.target.value) setHypotheticalThreshold(DEFAULT_HYPOTHETICAL_VALUE);
                    }}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="w-full flex ml-4 max-w-[65%] min-w-max table-auto text-left">
        <table className="w-full table-auto text-[12px]">
          {renderTableHeader()}
          {renderTableBody()}
        </table>
      </div>
    </div>
  );
}
