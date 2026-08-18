
const API_URL =
    "https://script.google.com/macros/s/AKfycbxer2kl8VqDKe2Y4WEAh9omokaBO7FysoHOtkFapufFdi0ZkkyT9QfXwV-d74OXN-Tm-w/exec";


// ============================================================
// ROLE
// ============================================================

const ROLE = "TL";

let allData = [];
let filteredData = [];


// ============================================================
// LOAD DATA
// ============================================================

async function loadData() {

    showLoading(true);
    hideError();

    try {

        const response =
            await fetch(API_URL);


        if (!response.ok) {

            throw new Error(
                "Unable to connect to Google Apps Script."
            );
        }


        const result =
            await response.json();


        if (!result.success) {

            throw new Error(
                result.error || "API error"
            );
        }


        allData =
            result.data || [];


        populateProgramFilter();

        populateBatchFilter();

        populateCurrentTermFilter();


        applyFilters();


    } catch (error) {

        console.error(error);


        showError(
            "Unable to load dashboard data. " +
            error.message
        );


    } finally {

        showLoading(false);

    }
}


// ============================================================
// PROGRAM FILTER
// ============================================================

function populateProgramFilter() {

    const select =
        document.getElementById(
            "programFilter"
        );


    if (!select) return;


    const currentValue =
        select.value;


    const programs = [
        ...new Set(
            allData
                .map(
                    row =>
                        String(
                            row["Program"] || ""
                        ).trim()
                )
                .filter(Boolean)
        )
    ].sort();


    select.innerHTML =
        '<option value="All">All Programs</option>';


    programs.forEach(
        program => {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                program;


            option.textContent =
                program;


            select.appendChild(
                option
            );

        }
    );


    if (
        programs.includes(
            currentValue
        )
    ) {

        select.value =
            currentValue;

    }
}


// ============================================================
// BATCH FILTER
// ============================================================

function populateBatchFilter() {

    const select =
        document.getElementById(
            "batchFilter"
        );


    if (!select) return;


    const currentValue =
        select.value;


    const batches = [
        ...new Set(
            allData
                .map(
                    row =>
                        String(
                            row["Batch"] || ""
                        ).trim()
                )
                .filter(Boolean)
        )
    ].sort();


    select.innerHTML =
        '<option value="All">All Batches</option>';


    batches.forEach(
        batch => {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                batch;


            option.textContent =
                batch;


            select.appendChild(
                option
            );

        }
    );


    if (
        batches.includes(
            currentValue
        )
    ) {

        select.value =
            currentValue;

    }
}


// ============================================================
// CURRENT TERM FILTER
// ============================================================

function populateCurrentTermFilter() {

    const select =
        document.getElementById(
            "currentTermFilter"
        );


    if (!select) return;


    const currentValue =
        select.value;


    const terms = [
        ...new Set(
            allData
                .map(
                    row =>
                        String(
                            row["Current Term"] || ""
                        ).trim()
                )
                .filter(Boolean)
        )
    ];


    select.innerHTML =
        '<option value="All">All Current Term</option>';


    terms.forEach(
        term => {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                term;


            option.textContent =
                term;


            select.appendChild(
                option
            );

        }
    );


    if (
        terms.includes(
            currentValue
        )
    ) {

        select.value =
            currentValue;

    }
}


// ============================================================
// FILTER DATA
// ============================================================

function applyFilters() {

    const searchInput =
        document.getElementById(
            "searchInput"
        );


    const programFilter =
        document.getElementById(
            "programFilter"
        );


    const trackFilter =
        document.getElementById(
            "trackFilter"
        );


    const batchFilter =
        document.getElementById(
            "batchFilter"
        );


    const currentTermFilter =
        document.getElementById(
            "currentTermFilter"
        );


    const search =
        searchInput
            ? searchInput.value
                .trim()
                .toLowerCase()
            : "";


    const program =
        programFilter
            ? programFilter.value
            : "All";


    const track =
        trackFilter
            ? trackFilter.value
            : "All";


    const batch =
        batchFilter
            ? batchFilter.value
            : "All";


    const currentTerm =
        currentTermFilter
            ? currentTermFilter.value
            : "All";


    filteredData =
        allData.filter(
            row => {

                // ----------------------------------------
                // PROGRAM
                // ----------------------------------------

                const programValue =
                    String(
                        row["Program"] || ""
                    ).trim();


                const programMatch =
                    program === "All" ||
                    programValue === program;


                // ----------------------------------------
                // TRACK
                // ----------------------------------------

                const trackValue =
                    String(
                        row["Track"] || ""
                    ).trim();


                const trackMatch =
                    track === "All" ||
                    trackValue === track;


                // ----------------------------------------
                // BATCH
                // ----------------------------------------

                const batchValue =
                    String(
                        row["Batch"] || ""
                    ).trim();


                const batchMatch =
                    batch === "All" ||
                    batchValue === batch;


                // ----------------------------------------
                // CURRENT TERM
                // ----------------------------------------

                const currentTermValue =
                    String(
                        row["Current Term"] || ""
                    ).trim();


                const currentTermMatch =
                    currentTerm === "All" ||
                    currentTermValue === currentTerm;


                // ----------------------------------------
                // ROLL NUMBER
                // ----------------------------------------

                const rollNo =
                    String(
                        row["Roll No"] ||
                        row["Roll no"] ||
                        row["Roll"] ||
                        ""
                    ).toLowerCase();


                // ----------------------------------------
                // EMAIL
                // Email is NOT displayed in table,
                // but is still available for searching.
                // ----------------------------------------

                const email =
                    String(
                        row["Email"] || ""
                    ).toLowerCase();


                // ----------------------------------------
                // SEARCH
                // ----------------------------------------

                const searchMatch =
                    search === "" ||
                    rollNo.includes(search) ||
                    email.includes(search);


                return (
                    programMatch &&
                    trackMatch &&
                    batchMatch &&
                    currentTermMatch &&
                    searchMatch
                );

            }
        );


    updateDashboard();
}


// ============================================================
// UPDATE DASHBOARD
// ============================================================

function updateDashboard() {

    updateCards();

    updateProgress();

    updateTable();
}


// ============================================================
// KPI CARDS
// ============================================================

function updateCards() {

    const total =
        filteredData.length;


    const track1 =
        filteredData.filter(
            row =>
                String(
                    row["Track"] || ""
                ).trim() ===
                "Track 1"
        ).length;


    const track2 =
        filteredData.filter(
            row =>
                String(
                    row["Track"] || ""
                ).trim() ===
                "Track 2"
        ).length;


    const completed =
        filteredData.filter(
            row =>
                Number(
                    row["Overall %"] ??
                    row["Overall"] ??
                    0
                ) >= 100
        ).length;


    const average =
        total === 0
            ? 0
            : Math.round(
                filteredData.reduce(
                    (
                        sum,
                        row
                    ) => {

                        return (
                            sum +
                            Number(
                                row["Overall %"] ??
                                row["Overall"] ??
                                0
                            )
                        );

                    },
                    0
                ) / total
            );


    setText(
        "totalLearners",
        formatNumber(total)
    );


    setText(
        "track1Count",
        formatNumber(track1)
    );


    setText(
        "track2Count",
        formatNumber(track2)
    );


    setText(
        "completedCount",
        formatNumber(completed)
    );


    setText(
        "averageCompletion",
        average + "%"
    );
}


// ============================================================
// STEP PROGRESS
// ============================================================

function updateProgress() {

    const steps = [
        "Step 1",
        "Step 2",
        "Step 3",
        "Step 4",
        "Step 5"
    ];


    steps.forEach(
        (
            step,
            index
        ) => {

            if (
                filteredData.length === 0
            ) {

                setProgress(
                    index + 1,
                    0
                );

                return;
            }


            const completed =
                filteredData.filter(
                    row =>
                        String(
                            row[step] || ""
                        )
                            .trim()
                            .toLowerCase() ===
                        "completed"
                ).length;


            const percent =
                Math.round(
                    (
                        completed /
                        filteredData.length
                    ) * 100
                );


            setProgress(
                index + 1,
                percent
            );

        }
    );
}


// ============================================================
// PROGRESS BAR
// ============================================================

function setProgress(
    step,
    percent
) {

    const percentElement =
        document.getElementById(
            `step${step}Percent`
        );


    const barElement =
        document.getElementById(
            `step${step}Bar`
        );


    if (percentElement) {

        percentElement.textContent =
            percent + "%";

    }


    if (barElement) {

        barElement.style.width =
            percent + "%";

    }
}


// ============================================================
// TABLE
// ============================================================
// Email ID is intentionally NOT displayed.
// Email is still searchable through applyFilters().
// ============================================================

function updateTable() {

    const tbody =
        document.getElementById(
            "tableBody"
        );


    if (!tbody) return;


    tbody.innerHTML = "";


    filteredData.forEach(
        row => {

            const tr =
                document.createElement(
                    "tr"
                );


            const rollNo =
                row["Roll No"] ||
                row["Roll no"] ||
                row["Roll"] ||
                "";


            const program =
                row["Program"] || "";


            const batch =
                row["Batch"] || "";


            const currentTerm =
                row["Current Term"] || "";


            const track =
                row["Track"] || "";


            const evaluationStatus =
                row["Evaluation Status"] ||
                "";


            const overall =
                row["Overall %"] ??
                row["Overall"] ??
                0;


            tr.innerHTML = `

                <td>
                    ${escapeHTML(
                        rollNo
                    )}
                </td>

                <td>
                    ${escapeHTML(
                        program
                    )}
                </td>

                <td>
                    ${escapeHTML(
                        batch
                    )}
                </td>

                <td>
                    ${escapeHTML(
                        currentTerm
                    )}
                </td>

                <td>
                    ${escapeHTML(
                        track
                    )}
                </td>

                ${statusCell(
                    row["Step 1"]
                )}

                ${statusCell(
                    row["Step 2"]
                )}

                ${statusCell(
                    row["Step 3"]
                )}

                ${statusCell(
                    row["Step 4"]
                )}

                ${statusCell(
                    row["Step 5"]
                )}

                <td>
                    ${evaluationStatusCell(
                        evaluationStatus
                    )}
                </td>

                <td class="overall">
                    ${escapeHTML(
                        String(
                            overall
                        )
                    )}%
                </td>

            `;


            tbody.appendChild(
                tr
            );

        }
    );


    setText(
        "resultCount",
        formatNumber(
            filteredData.length
        ) +
        " learners"
    );
}


// ============================================================
// STEP STATUS CELL
// ============================================================

function statusCell(
    value
) {

    const status =
        String(
            value || ""
        ).trim();


    const lower =
        status.toLowerCase();


    let className =
        "na";


    if (
        lower === "completed"
    ) {

        className =
            "completed";

    } else if (
        lower === "pending"
    ) {

        className =
            "pending";

    }


    return `
        <td>
            <span class="status ${className}">
                ${escapeHTML(
                    status || "N/A"
                )}
            </span>
        </td>
    `;
}


// ============================================================
// EVALUATION STATUS CELL
// ============================================================

function evaluationStatusCell(
    value
) {

    const status =
        String(
            value || ""
        ).trim();


    if (!status) {

        return `
            <span class="status na">
                N/A
            </span>
        `;
    }


    const lower =
        status.toLowerCase();


    let className =
        "pending";


    if (
        lower === "evaluated"
    ) {

        className =
            "completed";

    } else if (
        lower === "new submission" ||
        lower === "resubmission"
    ) {

        className =
            "pending";

    }


    return `
        <span class="status ${className}">
            ${escapeHTML(
                status
            )}
        </span>
    `;
}


// ============================================================
// DOWNLOAD CSV
// ============================================================

function downloadCSV(
    data,
    filename
) {

    if (
        !data.length
    ) {

        alert(
            "No data available to download."
        );

        return;
    }


    const headers =
        Object.keys(
            data[0]
        );


    const rows = [
        headers,

        ...data.map(
            row =>
                headers.map(
                    header =>
                        row[header] ??
                        ""
                )
        )
    ];


    const csv =
        rows
            .map(
                row =>
                    row
                        .map(
                            value =>
                                csvEscape(
                                    value
                                )
                        )
                        .join(",")
            )
            .join("\n");


    const blob =
        new Blob(
            [csv],
            {
                type:
                    "text/csv;charset=utf-8;"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href =
        url;


    link.download =
        filename;


    document.body.appendChild(
        link
    );


    link.click();


    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );
}


// ============================================================
// CSV ESCAPE
// ============================================================

function csvEscape(
    value
) {

    const text =
        String(
            value ?? ""
        );


    if (
        text.includes(",") ||
        text.includes('"') ||
        text.includes("\n") ||
        text.includes("\r")
    ) {

        return (
            '"' +
            text.replace(
                /"/g,
                '""'
            ) +
            '"'
        );

    }


    return text;
}


// ============================================================
// TL DOWNLOAD BUTTONS
// ============================================================

function setupDownloadButtons() {

    // TL has download access.


    const downloadAll =
        document.getElementById(
            "downloadAll"
        );


    const downloadTrack1 =
        document.getElementById(
            "downloadTrack1"
        );


    const downloadTrack2 =
        document.getElementById(
            "downloadTrack2"
        );


    // --------------------------------------------------------
    // DOWNLOAD ALL
    // --------------------------------------------------------

    if (downloadAll) {

        downloadAll.addEventListener(
            "click",
            () => {

                downloadCSV(
                    filteredData,
                    "Project_Dashboard_All.csv"
                );

            }
        );

    }


    // --------------------------------------------------------
    // DOWNLOAD TRACK 1
    // --------------------------------------------------------

    if (downloadTrack1) {

        downloadTrack1.addEventListener(
            "click",
            () => {

                const data =
                    filteredData.filter(
                        row =>
                            String(
                                row["Track"] ||
                                ""
                            ).trim() ===
                            "Track 1"
                    );


                downloadCSV(
                    data,
                    "Project_Dashboard_Track_1.csv"
                );

            }
        );

    }


    // --------------------------------------------------------
    // DOWNLOAD TRACK 2
    // --------------------------------------------------------

    if (downloadTrack2) {

        downloadTrack2.addEventListener(
            "click",
            () => {

                const data =
                    filteredData.filter(
                        row =>
                            String(
                                row["Track"] ||
                                ""
                            ).trim() ===
                            "Track 2"
                    );


                downloadCSV(
                    data,
                    "Project_Dashboard_Track_2.csv"
                );

            }
        );

    }
}


// ============================================================
// FILTER EVENTS
// ============================================================

function setupFilterEvents() {

    const searchInput =
        document.getElementById(
            "searchInput"
        );


    const programFilter =
        document.getElementById(
            "programFilter"
        );


    const trackFilter =
        document.getElementById(
            "trackFilter"
        );


    const batchFilter =
        document.getElementById(
            "batchFilter"
        );


    const currentTermFilter =
        document.getElementById(
            "currentTermFilter"
        );


    const clearBtn =
        document.getElementById(
            "clearBtn"
        );


    // --------------------------------------------------------
    // SEARCH
    // --------------------------------------------------------

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            applyFilters
        );

    }


    // --------------------------------------------------------
    // PROGRAM
    // --------------------------------------------------------

    if (programFilter) {

        programFilter.addEventListener(
            "change",
            applyFilters
        );

    }


    // --------------------------------------------------------
    // TRACK
    // --------------------------------------------------------

    if (trackFilter) {

        trackFilter.addEventListener(
            "change",
            applyFilters
        );

    }


    // --------------------------------------------------------
    // BATCH
    // --------------------------------------------------------

    if (batchFilter) {

        batchFilter.addEventListener(
            "change",
            applyFilters
        );

    }


    // --------------------------------------------------------
    // CURRENT TERM
    // --------------------------------------------------------

    if (currentTermFilter) {

        currentTermFilter.addEventListener(
            "change",
            applyFilters
        );

    }


    // --------------------------------------------------------
    // CLEAR FILTERS
    // --------------------------------------------------------

    if (clearBtn) {

        clearBtn.addEventListener(
            "click",
            () => {

                if (searchInput) {

                    searchInput.value =
                        "";

                }


                if (programFilter) {

                    programFilter.value =
                        "All";

                }


                if (trackFilter) {

                    trackFilter.value =
                        "All";

                }


                if (batchFilter) {

                    batchFilter.value =
                        "All";

                }


                if (currentTermFilter) {

                    currentTermFilter.value =
                        "All";

                }


                applyFilters();

            }
        );

    }
}


// ============================================================
// HELPER - FORMAT NUMBER
// ============================================================

function formatNumber(
    number
) {

    return Number(
        number
    ).toLocaleString(
        "en-IN"
    );
}


// ============================================================
// HELPER - ESCAPE HTML
// ============================================================

function escapeHTML(
    value
) {

    return String(
        value ?? ""
    )
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );
}


// ============================================================
// HELPER - SET TEXT
// ============================================================

function setText(
    id,
    value
) {

    const element =
        document.getElementById(
            id
        );


    if (element) {

        element.textContent =
            value;

    }
}


// ============================================================
// LOADING
// ============================================================

function showLoading(
    show
) {

    const element =
        document.getElementById(
            "loading"
        );


    if (element) {

        element.style.display =
            show
                ? "flex"
                : "none";

    }
}


// ============================================================
// ERROR
// ============================================================

function showError(
    message
) {

    const element =
        document.getElementById(
            "error"
        );


    if (!element) return;


    element.textContent =
        message;


    element.style.display =
        "block";
}


// ============================================================
// HIDE ERROR
// ============================================================

function hideError() {

    const element =
        document.getElementById(
            "error"
        );


    if (element) {

        element.style.display =
            "none";

    }
}


// ============================================================
// INITIALIZE
// ============================================================

setupFilterEvents();

setupDownloadButtons();

loadData();


// ============================================================
// AUTO REFRESH EVERY 5 MINUTES
// ============================================================

setInterval(
    () => {

        loadData();

    },
    5 * 60 * 1000
);
