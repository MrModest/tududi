'use strict';

const { ValidationError } = require('../../shared/errors');
const { DATE_FILTERS, TASK_STATUS_FILTERS } = require('../search/validation');

function validateName(name) {
    if (!name || name.trim() === '') {
        throw new ValidationError('View name is required');
    }
    return name.trim();
}

function validateTaskStatus(taskStatus) {
    if (!taskStatus) return null;
    if (!Object.keys(TASK_STATUS_FILTERS).includes(taskStatus)) {
        throw new ValidationError('Invalid task status');
    }
    return taskStatus;
}

function validateDateFilter(value, message) {
    if (!value) return null;
    if (!DATE_FILTERS.includes(value)) {
        throw new ValidationError(message);
    }
    return value;
}

function validateDue(due) {
    return validateDateFilter(due, 'Invalid due date filter');
}

function validateDefer(defer) {
    return validateDateFilter(defer, 'Invalid defer date filter');
}

function validateMatchAny(value = false) {
    if (typeof value !== 'boolean') {
        throw new ValidationError('Match any must be a boolean');
    }
    return value;
}

function validateExcludedProjectUid(value) {
    if (value == null || value === '') return null;
    if (typeof value !== 'string' || !/^[a-z0-9_-]{1,255}$/i.test(value)) {
        throw new ValidationError('Invalid excluded project UID');
    }
    return value;
}

function validateTaskOnlyFilters(filters, matchAny, excludedProjectUid) {
    if (
        (matchAny || excludedProjectUid) &&
        filters.length > 0 &&
        (filters.length !== 1 || filters[0] !== 'Task')
    ) {
        throw new ValidationError('These filters require a task View');
    }
}

module.exports = {
    validateMatchAny,
    validateExcludedProjectUid,
    validateTaskOnlyFilters,
    validateName,
    validateTaskStatus,
    validateDue,
    validateDefer,
};
